package com.sports.web.config;

import com.sports.common.dto.ErrorResponse;
import com.sports.common.exception.ApiErrorCode;
import com.sports.common.exception.DomainException;
import com.sports.common.exception.DuplicateResourceException;
import com.sports.common.exception.EntityNotFoundException;
import jakarta.validation.ConstraintViolationException;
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
 * Centralized REST exception translator applying the Error Catalog & Factory Method pattern.
 * Enforces government-grade zero information disclosure: internal exception messages,
 * DTO field schemas, stack traces, entity names, and third-party dependencies are never
 * exposed in HTTP responses.
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

    private static final Logger log = Logger.getLogger(GlobalExceptionHandler.class.getName());

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidationExceptions(MethodArgumentNotValidException ex) {
        log.log(Level.FINE, "DTO validation failed", ex);
        return buildResponse(ApiErrorCode.VALIDATION_FAILED);
    }

    @ExceptionHandler(ConstraintViolationException.class)
    public ResponseEntity<ErrorResponse> handleConstraintViolations(ConstraintViolationException ex) {
        log.log(Level.FINE, "Constraint validation failed", ex);
        return buildResponse(ApiErrorCode.VALIDATION_FAILED);
    }

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<ErrorResponse> handleInvalidInput(IllegalArgumentException ex) {
        log.log(Level.FINE, "Rejected invalid request input", ex);
        return buildResponse(ApiErrorCode.INVALID_REQUEST);
    }

    @ExceptionHandler(EntityNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(EntityNotFoundException ex) {
        log.log(Level.FINE, "Requested resource not found", ex);
        return buildResponse(ApiErrorCode.RESOURCE_NOT_FOUND);
    }

    @ExceptionHandler(NoResourceFoundException.class)
    public ResponseEntity<ErrorResponse> handleRouteNotFound(NoResourceFoundException ex) {
        return buildResponse(ApiErrorCode.ROUTE_NOT_FOUND);
    }

    @ExceptionHandler(DuplicateResourceException.class)
    public ResponseEntity<ErrorResponse> handleDuplicate(DuplicateResourceException ex) {
        log.log(Level.FINE, "Duplicate resource conflict", ex);
        return buildResponse(ApiErrorCode.DUPLICATE_RESOURCE);
    }

    @ExceptionHandler(BadCredentialsException.class)
    public ResponseEntity<ErrorResponse> handleBadCredentials(BadCredentialsException ex) {
        return buildResponse(ApiErrorCode.INVALID_CREDENTIALS);
    }

    @ExceptionHandler(DisabledException.class)
    public ResponseEntity<ErrorResponse> handleDisabledAccount(DisabledException ex) {
        return buildResponse(ApiErrorCode.ACCOUNT_PENDING);
    }

    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<ErrorResponse> handleAccessDenied(AccessDeniedException ex) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (isAnonymousOrUnauthenticated(auth)) {
            return buildResponse(ApiErrorCode.UNAUTHORIZED);
        }
        return buildResponse(ApiErrorCode.FORBIDDEN);
    }

    @ExceptionHandler(AuthenticationException.class)
    public ResponseEntity<ErrorResponse> handleAuthenticationException(AuthenticationException ex) {
        return buildResponse(ApiErrorCode.UNAUTHORIZED);
    }

    @ExceptionHandler(ErrorResponseException.class)
    public ResponseEntity<ErrorResponse> handleErrorResponseException(ErrorResponseException ex) {
        HttpStatusCode statusCode = ex.getStatusCode();
        ApiErrorCode mappedCode = mapStatusToErrorCode(statusCode.value());
        ErrorResponse response = new ErrorResponse(
                statusCode.value(),
                mappedCode.getCode(),
                mappedCode.getDefaultMessage(),
                null
        );
        return ResponseEntity.status(statusCode).body(response);
    }

    @ExceptionHandler(DomainException.class)
    public ResponseEntity<ErrorResponse> handleDomainException(DomainException ex) {
        log.log(Level.FINE, "Domain rule violation", ex);
        return buildResponse(ApiErrorCode.DOMAIN_RULE_VIOLATION);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGenericException(Exception ex) {
        log.log(Level.SEVERE, "Unhandled internal exception", ex);
        return buildResponse(ApiErrorCode.INTERNAL_SERVER_ERROR);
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
            default -> resolved.is4xxClientError()
                    ? ApiErrorCode.INVALID_REQUEST
                    : ApiErrorCode.INTERNAL_SERVER_ERROR;
        };
    }

    private ResponseEntity<ErrorResponse> buildResponse(ApiErrorCode errorCode) {
        ErrorResponse body = new ErrorResponse(
                errorCode.getStatusValue(),
                errorCode.getCode(),
                errorCode.getDefaultMessage(),
                null
        );
        return ResponseEntity.status(errorCode.getHttpStatus()).body(body);
    }
}
