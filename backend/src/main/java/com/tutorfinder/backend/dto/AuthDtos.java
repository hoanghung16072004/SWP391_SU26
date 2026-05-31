package com.tutorfinder.backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public class AuthDtos {

    /** POST /api/auth/login request body */
    public static class LoginRequest {

        @NotBlank(message = "Email is required.")
        @Email(message = "Email is invalid.")
        public String email;

        @NotBlank(message = "Password is required.")
        public String password;

        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }

    /** POST /api/auth/register request body */
    public static class RegisterRequest {

        @NotBlank(message = "Full name is required.")
        @Size(max = 200, message = "Full name must not exceed 200 characters.")
        private String fullName;

        @NotBlank(message = "Email is required.")
        @Email(message = "Email is invalid.")
        private String email;

        /**
         * Minimum 8 chars, at least one uppercase, one lowercase, one digit, one special char.
         * Matches the API spec: "password complexity enforced".
         */
        @NotBlank(message = "Password is required.")
        @Size(min = 8, message = "Password must be at least 8 characters.")
        @Pattern(
            regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&]).{8,}$",
            message = "Password must contain at least one uppercase letter, one lowercase letter, one digit, and one special character."
        )
        private String password;

        /** Valid values: Student | Tutor | Parent */
        @NotBlank(message = "Role is required.")
        @Pattern(regexp = "Student|Tutor|Parent", message = "Role must be Student, Tutor, or Parent.")
        private String role;

        public String getFullName() { return fullName; }
        public void setFullName(String fullName) { this.fullName = fullName; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
        public String getRole() { return role; }
        public void setRole(String role) { this.role = role; }
    }

    /** Nested user info returned in login response */
    public static class UserInfo {
        private Integer userId;
        private String role;

        public UserInfo() {}
        public UserInfo(Integer userId, String role) {
            this.userId = userId;
            this.role = role;
        }
        public Integer getUserId() { return userId; }
        public void setUserId(Integer userId) { this.userId = userId; }
        public String getRole() { return role; }
        public void setRole(String role) { this.role = role; }
    }

    /**
     * POST /api/auth/login response body.
     * Matches API spec: { "token": "...", "expiresAt": "...", "user": { "userId": 123, "role": "Student" } }
     */
    public static class AuthResponse {
        private String token;
        private String expiresAt;   // ISO 8601 string as per spec
        private UserInfo user;

        public AuthResponse() {}
        public AuthResponse(String token, String expiresAt, UserInfo user) {
            this.token = token;
            this.expiresAt = expiresAt;
            this.user = user;
        }

        public String getToken() { return token; }
        public void setToken(String token) { this.token = token; }
        public String getExpiresAt() { return expiresAt; }
        public void setExpiresAt(String expiresAt) { this.expiresAt = expiresAt; }
        public UserInfo getUser() { return user; }
        public void setUser(UserInfo user) { this.user = user; }
    }

    /**
     * POST /api/auth/register response body.
     * Matches API spec: { "userId": 123, "email": "...", "status": "PendingVerification" }
     */
    public static class RegisterResponse {
        private Integer userId;
        private String email;
        private String status;

        public RegisterResponse() {}
        public RegisterResponse(Integer userId, String email, String status) {
            this.userId = userId;
            this.email = email;
            this.status = status;
        }

        public Integer getUserId() { return userId; }
        public void setUserId(Integer userId) { this.userId = userId; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
    }
}
