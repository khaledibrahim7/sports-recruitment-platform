package com.sports.common.exception;

import org.springframework.http.HttpStatus;

import java.util.Locale;

/**
 * Centralized bilingual (Arabic & English) catalog of API error codes, HTTP status mappings,
 * and government-grade first-party user messages that prevent account enumeration,
 * schema reconnaissance, and technology fingerprinting.
 */
public enum ApiErrorCode {

    VALIDATION_FAILED(
            HttpStatus.BAD_REQUEST,
            "VALIDATION_FAILED",
            "يرجى استكمال الحقول المطلوبة والتأكد من صحة البيانات المدخلة.",
            "Please complete all required fields and verify the entered information."
    ),
    INVALID_REQUEST(
            HttpStatus.BAD_REQUEST,
            "INVALID_REQUEST",
            "لم يكتمل تنفيذ الطلب. يرجى مراجعة البيانات المدخلة والمحاولة مجددًا.",
            "The request could not be completed. Please review your entries and try again."
    ),
    DOMAIN_RULE_VIOLATION(
            HttpStatus.BAD_REQUEST,
            "DOMAIN_RULE_VIOLATION",
            "لم يكتمل تنفيذ الإجراء المطلوب. يرجى مراجعة البيانات والمحاولة مجددًا.",
            "The requested action could not be completed. Please review the details and try again."
    ),
    UNAUTHORIZED(
            HttpStatus.UNAUTHORIZED,
            "UNAUTHORIZED",
            "يرجى تسجيل الدخول للمتابعة.",
            "Please sign in to continue."
    ),
    INVALID_CREDENTIALS(
            HttpStatus.UNAUTHORIZED,
            "UNAUTHORIZED",
            "تعذر تسجيل الدخول بالبيانات المدخلة. يرجى التأكد من صحة البريد الإلكتروني وكلمة المرور، أو استكمال تفعيل الحساب إذا كان جديدًا.",
            "Unable to sign in with the provided credentials. Please verify your email and password, or complete account activation if newly registered."
    ),
    ACCOUNT_PENDING(
            HttpStatus.FORBIDDEN,
            "ACCOUNT_PENDING",
            "تعذر تسجيل الدخول بالبيانات المدخلة. يرجى التأكد من صحة البريد الإلكتروني وكلمة المرور، أو استكمال تفعيل الحساب إذا كان جديدًا.",
            "Unable to sign in with the provided credentials. Please verify your email and password, or complete account activation if newly registered."
    ),
    FORBIDDEN(
            HttpStatus.FORBIDDEN,
            "FORBIDDEN",
            "هذه الصلاحية غير متاحة لنوع حسابك الحالي.",
            "This action is not permitted for your current account role."
    ),
    RESOURCE_NOT_FOUND(
            HttpStatus.NOT_FOUND,
            "RESOURCE_NOT_FOUND",
            "المحتوى المطلوب غير متاح للعرض حاليًا.",
            "The requested content is currently unavailable."
    ),
    ROUTE_NOT_FOUND(
            HttpStatus.NOT_FOUND,
            "ROUTE_NOT_FOUND",
            "المحتوى المطلوب غير متاح للعرض حاليًا.",
            "The requested content is currently unavailable."
    ),
    DUPLICATE_RESOURCE(
            HttpStatus.CONFLICT,
            "DUPLICATE_RESOURCE",
            "لم يكتمل تنفيذ الطلب لتعارض البيانات المدخلة مع سجل قائم.",
            "The request could not be completed due to a conflict with an existing record."
    ),
    TOO_MANY_REQUESTS(
            HttpStatus.TOO_MANY_REQUESTS,
            "TOO_MANY_REQUESTS",
            "تم تجاوز الحد المسموح به من الطلبات المتتالية. يرجى الانتظار دقيقة ثم المحاولة مجددًا.",
            "Request limit exceeded. Please wait a minute before trying again."
    ),
    INTERNAL_SERVER_ERROR(
            HttpStatus.INTERNAL_SERVER_ERROR,
            "SERVICE_BUSY",
            "الخدمة قيد التحديث حاليًا. يرجى إعادة المحاولة بعد لحظات.",
            "The service is currently being updated. Please try again shortly."
    );

    private final HttpStatus httpStatus;
    private final String code;
    private final String defaultMessageAr;
    private final String defaultMessageEn;

    ApiErrorCode(HttpStatus httpStatus, String code, String defaultMessageAr, String defaultMessageEn) {
        this.httpStatus = httpStatus;
        this.code = code;
        this.defaultMessageAr = defaultMessageAr;
        this.defaultMessageEn = defaultMessageEn;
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
        return defaultMessageAr;
    }

    public String getMessage(String acceptLanguageHeader) {
        if (acceptLanguageHeader != null
                && acceptLanguageHeader.trim().toLowerCase(Locale.ROOT).startsWith("en")) {
            return defaultMessageEn;
        }
        return defaultMessageAr;
    }
}
