package com.tutorfinder.backend.controller;

import com.tutorfinder.backend.dto.AuthDtos;
import com.tutorfinder.backend.security.JwtUtils;
import com.tutorfinder.backend.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final Logger log = LoggerFactory.getLogger(AuthController.class);
    private final UserRepository userRepository;
    private final JwtUtils jwtUtils;

    public AuthController(UserRepository userRepository, JwtUtils jwtUtils) {
        this.userRepository = userRepository;
        this.jwtUtils = jwtUtils;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Validated @RequestBody AuthDtos.LoginRequest request) {
        log.info("Login called for {}", request.getEmail());
        return ResponseEntity.status(501).body("Not implemented");
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Object request) {
        return ResponseEntity.ok("OK");
    }
}