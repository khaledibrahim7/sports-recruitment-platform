package com.sports.web.service.registration;

import com.sports.auth.domain.Role;
import com.sports.auth.domain.User;
import com.sports.auth.dto.RegisterRequest;
import com.sports.player.domain.PlayerPosition;
import com.sports.player.domain.PlayerProfile;
import com.sports.player.repository.PlayerProfileRepository;
import jakarta.validation.ConstraintViolation;
import jakarta.validation.ConstraintViolationException;
import jakarta.validation.Validator;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.Period;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

/**
 * Registration strategy for {@link Role#PLAYER} accounts, handling minor/guardian validation
 * and {@link PlayerProfile} provisioning.
 */
@Component
public class PlayerRegistrationStrategy implements RoleRegistrationStrategy {

    private static final int MAX_PLAYER_AGE_YEARS = 60;
    private static final int ADULT_AGE_YEARS = 18;

    private final PlayerProfileRepository playerProfiles;
    private final Validator validator;

    public PlayerRegistrationStrategy(PlayerProfileRepository playerProfiles, Validator validator) {
        this.playerProfiles = playerProfiles;
        this.validator = validator;
    }

    @Override
    public Role supportedRole() {
        return Role.PLAYER;
    }

    @Override
    public void validate(RegisterRequest request) {
        RegisterRequest.PlayerRegistration details = requirePlayerDetails(request);
        validateBeanConstraints(details);
        validateRequiredFields(details);
        int age = calculateAndValidateAge(details.getBirthDate());
        if (age < ADULT_AGE_YEARS) {
            validateMinorGuardianDetails(details, request.getEmail());
        }
        parsePosition(details.getPosition());
    }

    @Override
    public Optional<String> createProfileAndResolveGuardianEmail(RegisterRequest request, User user) {
        RegisterRequest.PlayerRegistration details = requirePlayerDetails(request);
        int age = calculateAndValidateAge(details.getBirthDate());
        boolean minor = age < ADULT_AGE_YEARS;

        PlayerPosition primaryPosition = parsePosition(details.getPosition());
        PlayerProfile profile = new PlayerProfile();
        profile.setUserId(user.getId());
        profile.setFullName(user.getFullName());
        profile.setAge(age);
        profile.setPosition(primaryPosition);
        profile.setBirthDate(details.getBirthDate());
        profile.setNationality(details.getNationality().trim());
        profile.setCityCountry(details.getCityCountry().trim());
        profile.setPhone(details.getPhone().trim());
        profile.setPreferredFoot(details.getPreferredFoot());
        profile.setHeightCm(details.getHeightCm());
        profile.setWeightKg(details.getWeightKg());
        profile.setCurrentTeam(trimToNull(details.getCurrentTeam()));
        profile.setCompetitionLevel(details.getCompetitionLevel());
        profile.setPlayerGoal(details.getPlayerGoal());
        profile.setAvailableForTransfer(Boolean.TRUE.equals(details.getAvailableForTransfer()));
        profile.setVideoUrl(details.getVideoUrl());
        profile.setBio(trimToNull(details.getBio()));

        if (minor) {
            profile.setGuardianName(details.getGuardianName().trim());
            profile.setGuardianPhone(details.getGuardianPhone().trim());
        }

        populateSecondaryPositions(profile, details.getSecondaryPositions(), primaryPosition);
        if (!isBlank(details.getVideoUrl())) {
            profile.setVideoUrls(List.of(details.getVideoUrl()));
        }

        playerProfiles.save(profile);
        return minor ? Optional.of(details.getGuardianEmail().trim()) : Optional.empty();
    }

    private RegisterRequest.PlayerRegistration requirePlayerDetails(RegisterRequest request) {
        RegisterRequest.PlayerRegistration details = request.getPlayerProfileForValidation();
        if (details == null) {
            throw new IllegalArgumentException("Required player profile information is missing");
        }
        return details;
    }

    private void validateBeanConstraints(RegisterRequest.PlayerRegistration details) {
        Set<ConstraintViolation<RegisterRequest.PlayerRegistration>> violations = validator.validate(details);
        if (!violations.isEmpty()) {
            throw new ConstraintViolationException(violations);
        }
    }

    private void validateRequiredFields(RegisterRequest.PlayerRegistration details) {
        if (details.getBirthDate() == null
                || isBlank(details.getNationality())
                || isBlank(details.getCityCountry())
                || isBlank(details.getPhone())
                || isBlank(details.getPosition())
                || isBlank(details.getPreferredFoot())) {
            throw new IllegalArgumentException("Required player profile information is missing");
        }
    }

    private int calculateAndValidateAge(LocalDate birthDate) {
        LocalDate today = LocalDate.now();
        if (birthDate.isAfter(today) || birthDate.isBefore(today.minusYears(MAX_PLAYER_AGE_YEARS))) {
            throw new IllegalArgumentException("Birth date must be within the last 60 years and cannot be in the future");
        }
        return Period.between(birthDate, today).getYears();
    }

    private void validateMinorGuardianDetails(RegisterRequest.PlayerRegistration details, String playerEmail) {
        if (isBlank(details.getGuardianName())
                || isBlank(details.getGuardianPhone())
                || !Boolean.TRUE.equals(details.getGuardianConsent())
                || isBlank(details.getGuardianEmail())) {
            throw new IllegalArgumentException("Guardian name, phone, email, and consent are required for players under 18");
        }
        if (playerEmail != null && details.getGuardianEmail().trim().equalsIgnoreCase(playerEmail.trim())) {
            throw new IllegalArgumentException("A guardian email different from the player's email is required");
        }
    }

    private void populateSecondaryPositions(
            PlayerProfile profile,
            List<String> rawPositions,
            PlayerPosition primaryPosition) {
        if (rawPositions == null || rawPositions.isEmpty()) {
            return;
        }
        Set<PlayerPosition> secondary = rawPositions.stream()
                .map(this::parsePosition)
                .collect(Collectors.toSet());
        secondary.remove(primaryPosition);
        if (!secondary.isEmpty()) {
            profile.setSecondaryPositions(secondary);
        }
    }

    private PlayerPosition parsePosition(String position) {
        try {
            return PlayerPosition.valueOf(position);
        } catch (RuntimeException ex) {
            throw new IllegalArgumentException("Invalid player position");
        }
    }

    private static boolean isBlank(String value) {
        return value == null || value.isBlank();
    }

    private static String trimToNull(String value) {
        return isBlank(value) ? null : value.trim();
    }
}
