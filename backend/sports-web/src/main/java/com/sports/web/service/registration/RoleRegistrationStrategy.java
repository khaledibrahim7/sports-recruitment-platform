package com.sports.web.service.registration;

import com.sports.auth.domain.Role;
import com.sports.auth.domain.User;
import com.sports.auth.dto.RegisterRequest;

import java.util.Optional;

/**
 * Strategy contract for role-specific registration validation and profile provisioning.
 */
public interface RoleRegistrationStrategy {

    /**
     * Returns the account {@link Role} handled by this strategy.
     */
    Role supportedRole();

    /**
     * Validates role-specific registration payload before creating the user account.
     */
    void validate(RegisterRequest request);

    /**
     * Creates the role-specific profile entity for the newly registered user
     * and returns an optional guardian email if minor parental consent is required.
     */
    Optional<String> createProfileAndResolveGuardianEmail(RegisterRequest request, User user);
}
