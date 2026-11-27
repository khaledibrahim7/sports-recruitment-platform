package com.sports.web.config;

import com.sports.common.dto.ErrorResponse;
import com.sports.common.exception.ApiErrorCode;
import com.sports.common.exception.DomainException;
import com.sports.common.exception.DuplicateResourceException;
import com.sports.common.exception.EntityNotFoundException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.ConstraintViolationException;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.ErrorResponseException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * Centralized REST exception translator applying the Bilingual Error Catalog & Factory Method pattern.
 * Enforces government-grade zero information disclosure: internal exception messages,
 * DTO field schemas, stack traces, entity names, and third-party dependencies are never
 * exposed in HTTP responses.
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

    private static final Logger log = Logger.getLogger(GlobalExceptionHandler.class.getName());

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidationExceptions(
            MethodArgumentNotValidException ex,
            HttpServletRequest request) {
        log.log(Level.FINE, "DTO validation failed", ex);
        return buildResponse(ApiErrorCode.VALIDATION_FAILED, request);
    }

    @ExceptionHandler(ConstraintViolationException.class)
    public ResponseEntity<ErrorResponse> handleConstraintViolations(
            ConstraintViolationException ex,
            HttpServletRequest request) {
        log.log(Level.FINE, "Constraint validation failed", ex);
        return buildResponse(ApiErrorCode.VALIDATION_FAILED, request);
    }

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<ErrorResponse> handleInvalidInput(
            IllegalArgumentException ex,
            HttpServletRequest request) {
        log.log(Level.FINE, "Rejected invalid request input", ex);
        return buildResponse(ApiErrorCode.INVALID_REQUEST, request);
    }

    @ExceptionHandler(EntityNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(
            EntityNotFoundException ex,
            HttpServletRequest request) {
        log.log(Level.FINE, "Requested resource not found", ex);
        return buildResponse(ApiErrorCode.RESOURCE_NOT_FOUND, request);
    }

    @ExceptionHandler(NoResourceFoundException.class)
    public ResponseEntity<ErrorResponse> handleRouteNotFound(
            NoResourceFoundException ex,
            HttpServletRequest request) {
        return buildResponse(ApiErrorCode.ROUTE_NOT_FOUND, request);
    }

    @ExceptionHandler(DuplicateResourceException.class)
    public ResponseEntity<ErrorResponse> handleDuplicate(
            DuplicateResourceException ex,
            HttpServletRequest request) {
        log.log(Level.FINE, "Duplicate resource conflict", ex);
        return buildResponse(ApiErrorCode.DUPLICATE_RESOURCE, request);
    }

    @ExceptionHandler(BadCredentialsException.class)
    public ResponseEntity<ErrorResponse> handleBadCredentials(
            BadCredentialsException ex,
            HttpServletRequest request) {
        return buildResponse(ApiErrorCode.INVALID_CREDENTIALS, request);
    }

    @ExceptionHandler(DisabledException.class)
    public ResponseEntity<ErrorResponse> handleDisabledAccount(
            DisabledException ex,
            HttpServletRequest request) {
        return buildResponse(ApiErrorCode.ACCOUNT_PENDING, request);
    }

    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<ErrorResponse> handleAccessDenied(
            AccessDeniedException ex,
            HttpServletRequest request) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (isAnonymousOrUnauthenticated(auth)) {
            return buildResponse(ApiErrorCode.UNAUTHORIZED, request);
        }
        return buildResponse(ApiErrorCode.FORBIDDEN, request);
    }

    @ExceptionHandler(AuthenticationException.class)
    public ResponseEntity<ErrorResponse> handleAuthenticationException(
            AuthenticationException ex,
            HttpServletRequest request) {
        return buildResponse(ApiErrorCode.UNAUTHORIZED, request);
    }

    @ExceptionHandler(ErrorResponseException.class)
    public ResponseEntity<ErrorResponse> handleErrorResponseException(
            ErrorResponseException ex,
            HttpServletRequest request) {
        HttpStatusCode statusCode = ex.getStatusCode();
        ApiErrorCode mappedCode = mapStatusToErrorCode(statusCode.value());
        String lang = request != null ? request.getHeader(HttpHeaders.ACCEPT_LANGUAGE) : null;
        ErrorResponse response = new ErrorResponse(
                statusCode.value(),
                mappedCode.getCode(),
                mappedCode.getMessage(lang),
                null
        );
        return ResponseEntity.status(statusCode).body(response);
    }

    @ExceptionHandler(DomainException.class)
    public ResponseEntity<ErrorResponse> handleDomainException(
            DomainException ex,
            HttpServletRequest request) {
        log.log(Level.FINE, "Domain rule violation", ex);
        return buildResponse(ApiErrorCode.DOMAIN_RULE_VIOLATION, request);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGenericException(
            Exception ex,
            HttpServletRequest request) {
        log.log(Level.SEVERE, "Unhandled internal exception", ex);
        return buildResponse(ApiErrorCode.INTERNAL_SERVER_ERROR, request);
    }

    private boolean isAnonymousOrUnauthenticated(Authentication auth) {
        return auth == null || !auth.isAuthenticated() || auth instanceof AnonymousAuthenticationToken;
    }

    private ApiErrorCode mapStatusToErrorCode(int statusValue) {
        HttpStatus resolved = HttpStatus.resolve(statusValue);
        if (resolved == null) {
            return ApiErrorCode.INTERNAL_SERVER_ERROR;
        }
        return switch (resolved) {
            case BAD_REQUEST -> ApiErrorCode.INVALID_REQUEST;
            case UNAUTHORIZED -> ApiErrorCode.UNAUTHORIZED;
            case FORBIDDEN -> ApiErrorCode.FORBIDDEN;
            case NOT_FOUND -> ApiErrorCode.RESOURCE_NOT_FOUND;
            case CONFLICT -> ApiErrorCode.DUPLICATE_RESOURCE;
            case TOO_MANY_REQUESTS -> ApiErrorCode.TOO_MANY_REQUESTS;
            default -> resolved.is4xxClientError()
                    ? ApiErrorCode.INVALID_REQUEST
                    : ApiErrorCode.INTERNAL_SERVER_ERROR;
        };
    }

    private ResponseEntity<ErrorResponse> buildResponse(
            ApiErrorCode errorCode,
            HttpServletRequest request) {
        String lang = request != null ? request.getHeader(HttpHeaders.ACCEPT_LANGUAGE) : null;
        ErrorResponse body = new ErrorResponse(
                errorCode.getStatusValue(),
                errorCode.getCode(),
                errorCode.getMessage(lang),
                null
        );
        return ResponseEntity.status(errorCode.getHttpStatus()).body(body);
    }
}
