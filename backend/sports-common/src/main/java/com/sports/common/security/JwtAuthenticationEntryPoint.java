package com.sports.common.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.sports.common.dto.ErrorResponse;
import com.sports.common.exception.ApiErrorCode;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
public class JwtAuthenticationEntryPoint implements AuthenticationEntryPoint {

    private final ObjectMapper objectMapper = new ObjectMapper();

    @Override
    public void commence(
            HttpServletRequest request,
            HttpServletResponse response,
            AuthenticationException authException) throws IOException, ServletException {
        ApiErrorCode code = ApiErrorCode.UNAUTHORIZED;
        String lang = request.getHeader(HttpHeaders.ACCEPT_LANGUAGE);
        response.setStatus(code.getStatusValue());
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);

        ErrorResponse errorResponse = ErrorResponse.of(
                code.getStatusValue(),
                code.getCode(),
                code.getMessage(lang),
                null
        );

        response.getWriter().write(objectMapper.writeValueAsString(errorResponse));
    }
}
