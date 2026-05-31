package com.tutorfinder.backend.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.server.ResponseStatusException;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * Translates exceptions into the standardised error format defined in API spec §15:
 * { "code": "...", "message": "...", "details": [ { "field": "...", "error": "..." } ] }
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

    /** Business / domain exceptions declared in this application */
    @ExceptionHandler(ApiException.class)
    public ResponseEntity<Map<String, Object>> handleApi(ApiException ex) {
        return buildError(HttpStatus.BAD_REQUEST, "BusinessError", ex.getMessage(), null);
    }

    /** ResponseStatusException – used by AuthService for 401/409 etc. */
    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<Map<String, Object>> handleResponseStatus(ResponseStatusException ex) {
        HttpStatus status = HttpStatus.resolve(ex.getStatusCode().value());
        if (status == null) status = HttpStatus.INTERNAL_SERVER_ERROR;

        // Thay thế toàn bộ đoạn từ "String code = switch..." cho đến hết dấu "};" bằng đoạn này:
    String code;
    if (status == HttpStatus.BAD_REQUEST) {
        code = "BadRequest";
    } else if (status == HttpStatus.UNAUTHORIZED) {
        code = "Unauthorized";
    } else if (status == HttpStatus.FORBIDDEN) {
        code = "Forbidden";
    } else if (status == HttpStatus.NOT_FOUND) {
        code = "NotFound";
    } else if (status == HttpStatus.CONFLICT) {
        code = "Conflict";
    } else {
        code = "Error";
    }

    return buildError(status, code, ex.getReason(), null);
    }

    /** Bean-validation failures (@Valid on request body) */
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> handleValidation(MethodArgumentNotValidException ex) {
        List<Map<String, String>> details = ex.getBindingResult().getFieldErrors().stream()
                .map((FieldError fe) -> {
                    Map<String, String> detail = new LinkedHashMap<>();
                    detail.put("field", fe.getField());
                    detail.put("error", fe.getDefaultMessage());
                    return detail;
                })
                .collect(Collectors.toList());

        return buildError(HttpStatus.BAD_REQUEST, "ValidationError",
                "Request validation failed.", details);
    }

    /** Catch-all */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, Object>> handleAll(Exception ex) {
        ex.printStackTrace();
        return buildError(HttpStatus.INTERNAL_SERVER_ERROR, "InternalServerError",
                ex.getMessage(), null);
    }

    // -----------------------------------------------------------------------
    private ResponseEntity<Map<String, Object>> buildError(
            HttpStatus status,
            String code,
            String message,
            List<Map<String, String>> details) {

        Map<String, Object> body = new LinkedHashMap<>();
        body.put("code", code);
        body.put("message", message != null ? message : status.getReasonPhrase());
        if (details != null) body.put("details", details);

        return ResponseEntity.status(status).body(body);
    }
}
