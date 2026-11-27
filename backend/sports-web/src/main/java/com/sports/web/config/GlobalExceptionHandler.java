package com.sports.web.config;

import com.sports.common.dto.ErrorResponse;
import com.sports.common.dto.ErrorResponse.FieldErrorDetail;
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
import org.springframework.validation.FieldError;
import org.springframework.web.ErrorResponseException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import java.util.List;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * Centralized REST exception translator applying the Error Catalog & Factory Method pattern.
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

    private static final Logger log = Logger.getLogger(GlobalExceptionHandler.class.getName());

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidationExceptions(MethodArgumentNotValidException ex) {
        List<FieldErrorDetail> errors = ex.getBindingResult().getFieldErrors().stream()
                .map(this::toFieldErrorDetail)
                .toList();
        return buildResponse(ApiErrorCode.VALIDATION_FAILED, ApiErrorCode.VALIDATION_FAILED.getDefaultMessage(), errors);
    }

    @ExceptionHandler(ConstraintViolationException.class)
    public ResponseEntity<ErrorResponse> handleConstraintViolations(ConstraintViolationException ex) {
        List<FieldErrorDetail> errors = ex.getConstraintViolations().stream()
                .map(v -> new FieldErrorDetail(v.getPropertyPath().toString(), null, v.getMessage()))
                .toList();
        return buildResponse(ApiErrorCode.VALIDATION_FAILED, ApiErrorCode.VALIDATION_FAILED.getDefaultMessage(), errors);
    }

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<ErrorResponse> handleInvalidInput(IllegalArgumentException ex) {
        return buildResponse(ApiErrorCode.INVALID_REQUEST, ex.getMessage());
    }

    @ExceptionHandler(EntityNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(EntityNotFoundException ex) {
        return buildResponse(ApiErrorCode.RESOURCE_NOT_FOUND, ex.getMessage());
    }

    @ExceptionHandler(NoResourceFoundException.class)
    public ResponseEntity<ErrorResponse> handleRouteNotFound(NoResourceFoundException ex) {
        return buildResponse(ApiErrorCode.ROUTE_NOT_FOUND);
    }

    @ExceptionHandler(DuplicateResourceException.class)
    public ResponseEntity<ErrorResponse> handleDuplicate(DuplicateResourceException ex) {
        return buildResponse(ApiErrorCode.DUPLICATE_RESOURCE, ex.getMessage());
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
        HttpStatus resolved = HttpStatus.resolve(statusCode.value());
        String code = resolved != null ? resolved.name() : "HTTP_" + statusCode.value();
        String detail = resolveErrorDetail(ex);
        ErrorResponse response = new ErrorResponse(statusCode.value(), code, detail, null);
        return ResponseEntity.status(statusCode).body(response);
    }

    @ExceptionHandler(DomainException.class)
    public ResponseEntity<ErrorResponse> handleDomainException(DomainException ex) {
        return buildResponse(ApiErrorCode.DOMAIN_RULE_VIOLATION, ex.getMessage());
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGenericException(Exception ex) {
        log.log(Level.SEVERE, "Unhandled server error", ex);
        return buildResponse(ApiErrorCode.INTERNAL_SERVER_ERROR);
    }

    private FieldErrorDetail toFieldErrorDetail(FieldError error) {
        return new FieldErrorDetail(error.getField(), error.getRejectedValue(), error.getDefaultMessage());
    }

    private boolean isAnonymousOrUnauthenticated(Authentication auth) {
        return auth == null || !auth.isAuthenticated() || auth instanceof AnonymousAuthenticationToken;
    }

    private String resolveErrorDetail(ErrorResponseException ex) {
        if (ex instanceof ResponseStatusException rse && rse.getReason() != null) {
            return rse.getReason();
        }
        String bodyDetail = ex.getBody().getDetail();
        return bodyDetail != null ? bodyDetail : "Request could not be processed";
    }

    private ResponseEntity<ErrorResponse> buildResponse(ApiErrorCode errorCode) {
        return buildResponse(errorCode, errorCode.getDefaultMessage(), null);
    }

    private ResponseEntity<ErrorResponse> buildResponse(ApiErrorCode errorCode, String customMessage) {
        String message = (customMessage != null && !customMessage.isBlank())
                ? customMessage
                : errorCode.getDefaultMessage();
        return buildResponse(errorCode, message, null);
    }

    private ResponseEntity<ErrorResponse> buildResponse(
            ApiErrorCode errorCode,
            String message,
            List<FieldErrorDetail> fieldErrors) {
        ErrorResponse body = new ErrorResponse(
                errorCode.getStatusValue(),
                errorCode.getCode(),
                message,
                fieldErrors
        );
        return ResponseEntity.status(errorCode.getHttpStatus()).body(body);
    }
}
