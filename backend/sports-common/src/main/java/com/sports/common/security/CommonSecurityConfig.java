package com.sports.common.security;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.web.header.writers.ReferrerPolicyHeaderWriter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.net.URI;
import java.util.Arrays;
import java.util.List;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class CommonSecurityConfig {

    private static final int BCRYPT_STRENGTH = 12;
    private static final long HSTS_MAX_AGE_SECONDS = 31_536_000L;
    private static final long CORS_MAX_AGE_SECONDS = 3600L;
    private static final String PERMISSIONS_POLICY_VALUE = "camera=(), microphone=(), geolocation=(), payment=()";

    private static final String[] PUBLIC_ENDPOINTS = {
            "/api/v1/auth/**",
            "/api/v1/visitors/**",
            "/actuator/health"
    };

    private static final String[] DENIED_INFRASTRUCTURE_ENDPOINTS = {
            "/actuator/**",
            "/v3/api-docs/**",
            "/swagger-ui/**",
            "/swagger-ui.html"
    };

    /**
     * Private self-profile endpoints that must be evaluated before wildcard public GET rules.
     */
    private static final String[] AUTHENTICATED_SELF_PROFILE_ENDPOINTS = {
            "/api/v1/players/me",
            "/api/v1/players/me/**",
            "/api/v1/academies/me",
            "/api/v1/academies/me/**",
            "/api/v1/clubs/me",
            "/api/v1/clubs/me/**"
    };

    private static final String[] PUBLIC_CATALOG_GET_ENDPOINTS = {
            "/api/v1/players/videos/**",
            "/api/v1/players/**",
            "/api/v1/profile-media/images",
            "/api/v1/academies",
            "/api/v1/academies/{id}",
            "/api/v1/clubs",
            "/api/v1/clubs/{id}"
    };

    @Value("${app.security.allowed-origins:http://localhost:4200}")
    private String allowedOriginsRaw;

    @Value("${app.storage.s3.endpoint:}")
    private String storageEndpoint;

    private final JwtTokenProvider tokenProvider;
    private final UserDetailsService userDetailsService;
    private final JwtAuthenticationEntryPoint authenticationEntryPoint;
    private final JwtAccessDeniedHandler accessDeniedHandler;
    private final RateLimitingFilter rateLimitingFilter;

    public CommonSecurityConfig(
            JwtTokenProvider tokenProvider,
            UserDetailsService userDetailsService,
            JwtAuthenticationEntryPoint authenticationEntryPoint,
            JwtAccessDeniedHandler accessDeniedHandler,
            RateLimitingFilter rateLimitingFilter) {
        this.tokenProvider = tokenProvider;
        this.userDetailsService = userDetailsService;
        this.authenticationEntryPoint = authenticationEntryPoint;
        this.accessDeniedHandler = accessDeniedHandler;
        this.rateLimitingFilter = rateLimitingFilter;
    }

    @Bean
    public JwtAuthenticationFilter jwtAuthenticationFilter() {
        return new JwtAuthenticationFilter(tokenProvider, userDetailsService);
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder(BCRYPT_STRENGTH);
    }

    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration authenticationConfiguration) throws Exception {
        return authenticationConfiguration.getAuthenticationManager();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(parseAllowedOrigins());
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"));
        config.setAllowedHeaders(List.of(
                "Authorization", "Content-Type", "X-Requested-With", "x-amz-content-sha256", "x-amz-date",
                "Accept", "Origin", "Cache-Control"
        ));
        config.setExposedHeaders(List.of("Authorization"));
        config.setAllowCredentials(true);
        config.setMaxAge(CORS_MAX_AGE_SECONDS);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        String contentSecurityPolicy = buildContentSecurityPolicy();

        http
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .csrf(csrf -> csrf.disable())
            .exceptionHandling(ex -> ex
                .authenticationEntryPoint(authenticationEntryPoint)
                .accessDeniedHandler(accessDeniedHandler)
            )
            .sessionManagement(session ->
                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )
            .headers(headers -> headers
                .frameOptions(frame -> frame.deny())
                .contentTypeOptions(ct -> {})
                .httpStrictTransportSecurity(hsts -> hsts
                    .includeSubDomains(true)
                    .maxAgeInSeconds(HSTS_MAX_AGE_SECONDS)
                )
                .referrerPolicy(referrer ->
                    referrer.policy(ReferrerPolicyHeaderWriter.ReferrerPolicy.STRICT_ORIGIN_WHEN_CROSS_ORIGIN)
                )
                .addHeaderWriter((req, res) ->
                    res.setHeader("Permissions-Policy", PERMISSIONS_POLICY_VALUE)
                )
                .addHeaderWriter((req, res) ->
                    res.setHeader("Content-Security-Policy", contentSecurityPolicy)
                )
            )
            .authorizeHttpRequests(auth -> auth
                .requestMatchers(PUBLIC_ENDPOINTS).permitAll()
                .requestMatchers("/api/v1/ai-agent/**").authenticated()
                .requestMatchers(DENIED_INFRASTRUCTURE_ENDPOINTS).denyAll()
                .requestMatchers(AUTHENTICATED_SELF_PROFILE_ENDPOINTS).authenticated()
                .requestMatchers(HttpMethod.GET, PUBLIC_CATALOG_GET_ENDPOINTS).permitAll()
                .anyRequest().authenticated()
            );

        http.addFilterBefore(rateLimitingFilter, UsernamePasswordAuthenticationFilter.class);
        http.addFilterBefore(jwtAuthenticationFilter(), UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    private List<String> parseAllowedOrigins() {
        return Arrays.stream(allowedOriginsRaw.split(","))
                .map(String::trim)
                .filter(origin -> !origin.isEmpty())
                .toList();
    }

    private String buildContentSecurityPolicy() {
        return String.join("; ",
                "default-src 'self'",
                "script-src 'self' 'unsafe-inline'",
                "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
                "font-src 'self' https://fonts.gstatic.com https://ka-f.fontawesome.com",
                "img-src 'self' data: blob: https:",
                "frame-src https://www.youtube.com https://www.youtube-nocookie.com https://drive.google.com https://player.vimeo.com",
                ("connect-src 'self' " + storageConnectOrigin()).trim(),
                "object-src 'none'",
                "base-uri 'self'"
        );
    }

    private String storageConnectOrigin() {
        if (storageEndpoint == null || storageEndpoint.isBlank()) {
            return "";
        }
        try {
            URI endpoint = URI.create(storageEndpoint);
            if (!"https".equalsIgnoreCase(endpoint.getScheme()) || endpoint.getHost() == null) {
                return "";
            }
            return endpoint.getScheme() + "://" + endpoint.getAuthority();
        } catch (IllegalArgumentException ex) {
            return "";
        }
    }
}
