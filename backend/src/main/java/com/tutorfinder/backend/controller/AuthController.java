package com.tutorfinder.backend.controller;

import com.tutorfinder.backend.dto.AuthDtos;
import com.tutorfinder.backend.security.JwtUtils;
import com.tutorfinder.backend.service.AuthService;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Authentication endpoints.
 * Base URL: /api/auth
 */
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final Logger log = LoggerFactory.getLogger(AuthController.class);
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    /**
     * POST /api/auth/login
     * Authenticate a user and return a JWT.
     * Success: 200 OK  { token, expiresAt, user: { userId, role } }
     * Error:   400 (validation) | 401 (bad credentials)
     */
    @PostMapping("/login")
    public ResponseEntity<AuthDtos.AuthResponse> login(
            @Valid @RequestBody AuthDtos.LoginRequest request) {
        log.info("Login attempt for email={}", request.getEmail());
        AuthDtos.AuthResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }

    /**
     * POST /api/auth/register
     * Register a new user account.
     * Success: 201 Created  { userId, email, status: "PendingVerification" }
     * Error:   400 (validation) | 409 (duplicate email)
     */
    @PostMapping("/register")
    public ResponseEntity<AuthDtos.RegisterResponse> register(
            @Valid @RequestBody AuthDtos.RegisterRequest request) {
        log.info("Register attempt for email={}", request.getEmail());
        AuthDtos.RegisterResponse response = authService.register(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}