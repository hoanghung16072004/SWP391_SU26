package com.tutorfinder.backend.service;

import com.tutorfinder.backend.dto.AuthDtos;
import com.tutorfinder.backend.entity.User;
import com.tutorfinder.backend.entity.RoleType;
import com.tutorfinder.backend.exception.ApiException;
import com.tutorfinder.backend.repository.UserRepository;
import com.tutorfinder.backend.security.JwtUtils;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;

@Service
public class AuthService {

    private static final org.slf4j.Logger log = org.slf4j.LoggerFactory.getLogger(AuthService.class);

    private final UserRepository userRepository;
    private final JwtUtils jwtUtils;
    private final AuthenticationManager authenticationManager;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository,
                       JwtUtils jwtUtils,
                       AuthenticationManager authenticationManager,
                       PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.jwtUtils = jwtUtils;
        this.authenticationManager = authenticationManager;
        this.passwordEncoder = passwordEncoder;
    }

    /**
     * Authenticate user and return JWT token.
     * POST /api/auth/login
     */
    public AuthDtos.AuthResponse login(AuthDtos.LoginRequest request) {
        log.info("STEP 1: Starting login authentication for email={}", request.getEmail());
        try {
            log.info("STEP 1.1: Calling authenticationManager.authenticate");
            Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
            );
            log.info("STEP 1.2: Authentication successful");
        } catch (BadCredentialsException ex) {
            log.error("Authentication failed: Bad credentials");
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password.");
        } catch (DisabledException ex) {
            log.error("Authentication failed: Account disabled");
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Account is not active.");
        }

        log.info("STEP 2: Querying user from database for email={}", request.getEmail());
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> {
                    log.error("User not found in database: {}", request.getEmail());
                    return new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not found.");
                });
        log.info("STEP 2.1: User found in database with role={}", user.getRole());

        log.info("STEP 3: Generating JWT token");
        String token = jwtUtils.generateToken(user.getEmail());
        log.info("STEP 3.1: Token generated successfully");

        // Compute ISO-8601 expiry string
        long expirationMs = 3_600_000L; // 1h — matches jwt.expiration-ms in application.yml
        String expiresAt = OffsetDateTime.ofInstant(
                Instant.ofEpochMilli(System.currentTimeMillis() + expirationMs),
                ZoneOffset.UTC
        ).format(DateTimeFormatter.ISO_OFFSET_DATE_TIME);

        log.info("STEP 4: Creating AuthResponse DTO");
        AuthDtos.UserInfo userInfo = new AuthDtos.UserInfo(user.getUserId(), user.getRole().name());
        log.info("STEP 4.1: AuthResponse created successfully");
        return new AuthDtos.AuthResponse(token, expiresAt, userInfo);
    }

    /**
     * Register a new user account.
     * POST /api/auth/register
     * Returns 201 Created with { userId, email, status: "PendingVerification" }
     */
    public AuthDtos.RegisterResponse register(AuthDtos.RegisterRequest request) {
        // 409 if email already exists
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already registered.");
        }

        User user = new User();
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
        user.setRole(RoleType.valueOf(request.getRole()));
        // Status must match DB CHECK constraint: 'Active','Inactive','Suspended'
        // New accounts start as Active. OTP email verification is a separate flow.
        user.setStatus("Active");
        user.setCreatedAt(OffsetDateTime.now(ZoneOffset.UTC));

        User saved = userRepository.save(user);

        return new AuthDtos.RegisterResponse(saved.getUserId(), saved.getEmail(), saved.getStatus());
    }
}
