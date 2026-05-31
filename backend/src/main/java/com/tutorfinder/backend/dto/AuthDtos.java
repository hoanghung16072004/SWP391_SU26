package com.tutorfinder.backend.dto;

public class AuthDtos {
    public static class LoginRequest {
        public String email;
        public String password;

        // getters/setters
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }

    public static class AuthResponse {
        private String token;
        private long expiresAt;

        public AuthResponse() {}
        public AuthResponse(String token, long expiresAt) { this.token = token; this.expiresAt = expiresAt; }
        public String getToken() { return token; }
        public void setToken(String token) { this.token = token; }
        public long getExpiresAt() { return expiresAt; }
        public void setExpiresAt(long expiresAt) { this.expiresAt = expiresAt; }
    }
}
