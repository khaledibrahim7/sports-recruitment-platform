package com.sports.common.exception;

import org.springframework.http.HttpStatus;

/**
 * Centralized catalog of API error codes, HTTP status mappings, and safe default messages.
 */
public enum ApiErrorCode {

    VALIDATION_FAILED(
            HttpStatus.BAD_REQUEST,
            "VALIDATION_FAILED",
            "Input validation failed for one or more fields"
    ),
    INVALID_REQUEST(
            HttpStatus.BAD_REQUEST,
            "INVALID_REQUEST",
            "Invalid request parameters"
    ),
    DOMAIN_RULE_VIOLATION(
            HttpStatus.BAD_REQUEST,
            "DOMAIN_RULE_VIOLATION",
            "A business rule was violated"
    ),
    UNAUTHORIZED(
            HttpStatus.UNAUTHORIZED,
            "UNAUTHORIZED",
            "Authentication is required to access this resource"
    ),
    INVALID_CREDENTIALS(
            HttpStatus.UNAUTHORIZED,
            "UNAUTHORIZED",
            "Invalid email or password provided"
    ),
    ACCOUNT_PENDING(
            HttpStatus.FORBIDDEN,
            "ACCOUNT_PENDING",
            "يرجى تأكيد البريد وموافقة ولي الأمر، وانتظار مراجعة المؤسسة عند الحاجة."
    ),
    FORBIDDEN(
            HttpStatus.FORBIDDEN,
            "FORBIDDEN",
            "You do not have authorization to perform this operation"
    ),
    RESOURCE_NOT_FOUND(
            HttpStatus.NOT_FOUND,
            "RESOURCE_NOT_FOUND",
            "The requested resource was not found"
    ),
    ROUTE_NOT_FOUND(
            HttpStatus.NOT_FOUND,
            "ROUTE_NOT_FOUND",
            "The requested endpoint was not found"
    ),
    DUPLICATE_RESOURCE(
            HttpStatus.CONFLICT,
            "DUPLICATE_RESOURCE",
            "Resource already exists"
    ),
    INTERNAL_SERVER_ERROR(
            HttpStatus.INTERNAL_SERVER_ERROR,
            "INTERNAL_SERVER_ERROR",
            "حدث خطأ داخلي في الخادم. يرجى المحاولة لاحقًا أو التواصل مع الدعم الفني."
    );

    private final HttpStatus httpStatus;
    private final String code;
    private final String defaultMessage;

    ApiErrorCode(HttpStatus httpStatus, String code, String defaultMessage) {
        this.httpStatus = httpStatus;
        this.code = code;
        this.defaultMessage = defaultMessage;
    }

    public HttpStatus getHttpStatus() {
        return httpStatus;
    }

    public int getStatusValue() {
        return httpStatus.value();
    }

    public String getCode() {
        return code;
    }

    public String getDefaultMessage() {
        return defaultMessage;
    }
}
