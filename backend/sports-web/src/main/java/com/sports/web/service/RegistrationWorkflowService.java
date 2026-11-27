package com.sports.web.service;

import com.sports.auth.domain.Role;
import com.sports.auth.domain.User;
import com.sports.auth.dto.AuthResponse;
import com.sports.auth.dto.RegisterRequest;
import com.sports.auth.repository.UserRepository;
import com.sports.auth.service.AuthService;
import com.sports.web.service.registration.RoleRegistrationStrategy;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.EnumMap;
import java.util.List;
import java.util.Map;

/**
 * Orchestrates multi-step user registration using the Strategy Pattern ({@link RoleRegistrationStrategy})
 * for role-specific validation, profile creation, and verification workflow dispatch.
 */
@Service
public class RegistrationWorkflowService {

    private final AuthService authService;
    private final UserRepository users;
    private final AccountVerificationService verificationService;
    private final Map<Role, RoleRegistrationStrategy> strategiesByRole;

    public RegistrationWorkflowService(
            AuthService authService,
            UserRepository users,
            AccountVerificationService verificationService,
            List<RoleRegistrationStrategy> strategies) {
        this.authService = authService;
        this.users = users;
        this.verificationService = verificationService;
        this.strategiesByRole = buildStrategyRegistry(strategies);
    }

    @Transactional
    public void register(RegisterRequest request) {
        RoleRegistrationStrategy strategy = resolveStrategy(request.getRole());
        strategy.validate(request);

        AuthResponse response = authService.register(request);
        if (response.getUserId() == null) {
            return;
        }

        User registeredUser = users.findById(response.getUserId()).orElseThrow();
        String guardianEmail = strategy
                .createProfileAndResolveGuardianEmail(request, registeredUser)
                .orElse(null);

        verificationService.sendRegistrationEmails(registeredUser, guardianEmail);
    }

    private RoleRegistrationStrategy resolveStrategy(Role role) {
        if (role == null || role == Role.ADMIN) {
            throw new IllegalArgumentException("Choose a supported account type");
        }
        RoleRegistrationStrategy strategy = strategiesByRole.get(role);
        if (strategy == null) {
            throw new IllegalArgumentException("Choose a supported account type");
        }
        return strategy;
    }

    private static Map<Role, RoleRegistrationStrategy> buildStrategyRegistry(
            List<RoleRegistrationStrategy> strategies) {
        Map<Role, RoleRegistrationStrategy> registry = new EnumMap<>(Role.class);
        for (RoleRegistrationStrategy strategy : strategies) {
            registry.put(strategy.supportedRole(), strategy);
        }
        return Map.copyOf(registry);
    }
}
