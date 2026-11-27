package com.sports.auth.service;

import com.sports.auth.domain.Role;
import com.sports.auth.domain.User;
import com.sports.auth.dto.AuthResponse;
import com.sports.auth.dto.LoginRequest;
import com.sports.auth.dto.RegisterRequest;
import com.sports.auth.repository.UserRepository;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.time.LocalDate;
import java.time.Period;
import java.util.Locale;

@Service
public class AuthServiceImpl implements AuthService {

    private static final int MAX_BCRYPT_PASSWORD_BYTES = 72;
    private static final int ADULT_AGE_YEARS = 18;
    private static final String CURRENT_TERMS_VERSION = "2026-10";

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;

    public AuthServiceImpl(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
    }

    @Override
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        validateRegistrationRequest(request);

        String normalizedEmail = normalizeEmail(request.getEmail());
        request.setEmail(normalizedEmail);

        if (userRepository.existsByEmail(normalizedEmail)) {
            return new AuthResponse(null, null, normalizedEmail, "", request.getRole());
        }

        User newUser = createUnverifiedUser(request, normalizedEmail);
        User savedUser = userRepository.save(newUser);
        return toAuthResponse(savedUser);
    }

    @Override
    public AuthResponse login(LoginRequest request) {
        String normalizedEmail = normalizeEmail(request.getEmail());
        request.setEmail(normalizedEmail);
        validatePasswordByteLength(request.getPassword());

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(normalizedEmail, request.getPassword())
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        User user = userRepository.findByEmail(normalizedEmail)
                .orElseThrow(() -> new IllegalStateException("Authenticated user not found"));

        return toAuthResponse(user);
    }

    private void validateRegistrationRequest(RegisterRequest request) {
        if (request.getRole() == null || request.getRole() == Role.ADMIN) {
            throw new IllegalArgumentException("Choose a supported account type");
        }
        if (!request.isTermsAccepted()) {
            throw new IllegalArgumentException("Terms and privacy consent is required");
        }
        validatePasswordByteLength(request.getPassword());
    }

    private void validatePasswordByteLength(String password) {
        if (password == null || password.getBytes(StandardCharsets.UTF_8).length > MAX_BCRYPT_PASSWORD_BYTES) {
            throw new IllegalArgumentException("Password must be no longer than 72 UTF-8 bytes");
        }
    }

    private String normalizeEmail(String email) {
        return email.trim().toLowerCase(Locale.ROOT);
    }

    private User createUnverifiedUser(RegisterRequest request, String normalizedEmail) {
        String displayName = resolveDisplayName(request.getFullName(), normalizedEmail);
        User user = new User(
                normalizedEmail,
                passwordEncoder.encode(request.getPassword()),
                request.getRole(),
                displayName
        );
        user.setTermsAccepted(request.isTermsAccepted());
        user.setTermsVersion(CURRENT_TERMS_VERSION);
        user.setTermsAcceptedAt(Instant.now());
        user.setEmailVerified(false);
        user.setOrganizationApproved(request.getRole() == Role.PLAYER);
        user.setGuardianConsentVerified(!isMinorPlayer(request));
        return user;
    }

    private String resolveDisplayName(String fullName, String normalizedEmail) {
        return (fullName != null && !fullName.isBlank())
                ? fullName.trim()
                : normalizedEmail.split("@")[0];
    }

    private boolean isMinorPlayer(RegisterRequest request) {
        if (request.getRole() != Role.PLAYER) {
            return false;
        }
        RegisterRequest.PlayerRegistration player = request.getPlayerProfileForValidation();
        if (player == null || player.getBirthDate() == null) {
            return false;
        }
        return Period.between(player.getBirthDate(), LocalDate.now()).getYears() < ADULT_AGE_YEARS;
    }

    private AuthResponse toAuthResponse(User user) {
        return new AuthResponse(null, user.getId(), user.getEmail(), user.getFullName(), user.getRole());
    }
}
