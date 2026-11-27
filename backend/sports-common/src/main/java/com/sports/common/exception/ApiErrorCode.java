package com.sports.common.exception;

import org.springframework.http.HttpStatus;

/**
 * Centralized catalog of API error codes, HTTP status mappings, and government-grade
 * first-party user messages that prevent account enumeration, schema reconnaissance,
 * and technology fingerprinting.
 */
public enum ApiErrorCode {

    VALIDATION_FAILED(
            HttpStatus.BAD_REQUEST,
            "VALIDATION_FAILED",
            "يرجى استكمال الحقول المطلوبة والتأكد من صحة البيانات المدخلة."
    ),
    INVALID_REQUEST(
            HttpStatus.BAD_REQUEST,
            "INVALID_REQUEST",
            "لم يكتمل تنفيذ الطلب. يرجى مراجعة البيانات المدخلة والمحاولة مجددًا."
    ),
    DOMAIN_RULE_VIOLATION(
            HttpStatus.BAD_REQUEST,
            "DOMAIN_RULE_VIOLATION",
            "لم يكتمل تنفيذ الإجراء المطلوب. يرجى مراجعة البيانات والمحاولة مجددًا."
    ),
    UNAUTHORIZED(
            HttpStatus.UNAUTHORIZED,
            "UNAUTHORIZED",
            "يرجى تسجيل الدخول للمتابعة."
    ),
    INVALID_CREDENTIALS(
            HttpStatus.UNAUTHORIZED,
            "UNAUTHORIZED",
            "تعذر تسجيل الدخول بالبيانات المدخلة. يرجى التأكد من صحة البريد الإلكتروني وكلمة المرور، أو استكمال تفعيل الحساب إذا كان جديدًا."
    ),
    ACCOUNT_PENDING(
            HttpStatus.FORBIDDEN,
            "ACCOUNT_PENDING",
            "تعذر تسجيل الدخول بالبيانات المدخلة. يرجى التأكد من صحة البريد الإلكتروني وكلمة المرور، أو استكمال تفعيل الحساب إذا كان جديدًا."
    ),
    FORBIDDEN(
            HttpStatus.FORBIDDEN,
            "FORBIDDEN",
            "هذه الصلاحية غير متاحة لنوع حسابك الحالي."
    ),
    RESOURCE_NOT_FOUND(
            HttpStatus.NOT_FOUND,
            "RESOURCE_NOT_FOUND",
            "المحتوى المطلوب غير متاح للعرض حاليًا."
    ),
    ROUTE_NOT_FOUND(
            HttpStatus.NOT_FOUND,
            "ROUTE_NOT_FOUND",
            "المحتوى المطلوب غير متاح للعرض حاليًا."
    ),
    DUPLICATE_RESOURCE(
            HttpStatus.CONFLICT,
            "DUPLICATE_RESOURCE",
            "لم يكتمل تنفيذ الطلب لتعارض البيانات المدخلة مع سجل قائم."
    ),
    INTERNAL_SERVER_ERROR(
            HttpStatus.INTERNAL_SERVER_ERROR,
            "SERVICE_BUSY",
            "الخدمة قيد التحديث حاليًا. يرجى إعادة المحاولة بعد لحظات."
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
