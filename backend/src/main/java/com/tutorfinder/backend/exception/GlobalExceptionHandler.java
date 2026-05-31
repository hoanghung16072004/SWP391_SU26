package com.tutorfinder.backend.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

   @ExceptionHandler(ApiException.class)
public ResponseEntity<Map<String, String>> handleApi(ApiException ex) {

    Map<String, String> response = new HashMap<>();
    response.put("error", ex.getMessage());

    return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
}


    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<?> handleValidation(MethodArgumentNotValidException ex) {
        Map<String, String> errors = new HashMap<>();
        ex.getBindingResult().getFieldErrors().forEach(err -> errors.put(err.getField(), err.getDefaultMessage()));
        Map<String, String> response = new HashMap<>();
response.put("error", ex.getMessage());

return ResponseEntity.status(HttpStatus.BAD_REQUEST)
        .body(response);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<?> handleAll(Exception ex) {
        Map<String, String> response = new HashMap<>();
response.put("error", ex.getMessage());

return ResponseEntity.status(HttpStatus.BAD_REQUEST)
        .body(response);
    }
}
