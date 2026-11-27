package com.sports.web.service.registration;

import com.sports.auth.domain.Role;
import com.sports.auth.domain.User;
import com.sports.auth.dto.RegisterRequest;
import com.sports.club.domain.ClubProfile;
import com.sports.club.repository.ClubProfileRepository;
import org.springframework.stereotype.Component;

import java.util.Optional;

/**
 * Registration strategy for {@link Role#CLUB} accounts.
 */
@Component
public class ClubRegistrationStrategy implements RoleRegistrationStrategy {

    private final ClubProfileRepository clubProfiles;

    public ClubRegistrationStrategy(ClubProfileRepository clubProfiles) {
        this.clubProfiles = clubProfiles;
    }

    @Override
    public Role supportedRole() {
        return Role.CLUB;
    }

    @Override
    public void validate(RegisterRequest request) {
        if (request.getClubProfile() == null) {
            throw new IllegalArgumentException("Club registration details are required");
        }
    }

    @Override
    public Optional<String> createProfileAndResolveGuardianEmail(RegisterRequest request, User user) {
        RegisterRequest.ClubRegistration details = request.getClubProfile();
        ClubProfile profile = new ClubProfile();
        profile.setUser(user);
        profile.setClubName(details.getClubName().trim());
        profile.setCityCountry(details.getCityCountry().trim());
        profile.setContactPhone(details.getPhone().trim());
        profile.setWebsiteOrPageUrl(details.getWebsiteOrPageUrl());
        profile.setDescription(details.getDescription());
        profile.setLeagueLevel(details.getLeagueLevel());
        profile.setActivelyRecruiting(Boolean.TRUE.equals(details.getActivelyRecruiting()));
        clubProfiles.save(profile);
        return Optional.empty();
    }
}
