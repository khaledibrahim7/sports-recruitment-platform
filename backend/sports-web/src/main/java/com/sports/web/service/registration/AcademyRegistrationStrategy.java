package com.sports.web.service.registration;

import com.sports.academy.domain.AcademyProfile;
import com.sports.academy.repository.AcademyProfileRepository;
import com.sports.auth.domain.Role;
import com.sports.auth.domain.User;
import com.sports.auth.dto.RegisterRequest;
import org.springframework.stereotype.Component;

import java.util.Optional;

/**
 * Registration strategy for {@link Role#ACADEMY} accounts.
 */
@Component
public class AcademyRegistrationStrategy implements RoleRegistrationStrategy {

    private final AcademyProfileRepository academyProfiles;

    public AcademyRegistrationStrategy(AcademyProfileRepository academyProfiles) {
        this.academyProfiles = academyProfiles;
    }

    @Override
    public Role supportedRole() {
        return Role.ACADEMY;
    }

    @Override
    public void validate(RegisterRequest request) {
        if (request.getAcademyProfile() == null) {
            throw new IllegalArgumentException("Academy registration details are required");
        }
    }

    @Override
    public Optional<String> createProfileAndResolveGuardianEmail(RegisterRequest request, User user) {
        RegisterRequest.AcademyRegistration details = request.getAcademyProfile();
        AcademyProfile profile = new AcademyProfile();
        profile.setUser(user);
        profile.setAcademyName(details.getAcademyName().trim());
        profile.setCityCountry(details.getCityCountry().trim());
        profile.setContactPhone(details.getPhone().trim());
        profile.setWebsiteOrPageUrl(details.getWebsiteOrPageUrl());
        profile.setDescription(details.getDescription());
        profile.setAgeGroups(details.getAgeGroups());
        profile.setTrainingType(details.getTrainingType());
        academyProfiles.save(profile);
        return Optional.empty();
    }
}
