# TutorFinder Security Specification Document

## 1. Introduction

This document defines security requirements for the TutorFinder platform. It covers authentication, authorization, data protection, API security, payment security, file handling, and monitoring, aligned with the provided master specification.

## 2. Authentication Security

* User authentication is mandatory for protected operations.
* Registration requires email verification through OTP before account activation.
* Login credentials are validated against securely stored password hashes.
* Failed login attempts must be monitored and subject to throttling or temporary lockout.
* Password reset uses OTP verification to confirm user identity.

## 3. JWT Security

* JWTs are issued after successful authentication and contain user ID, role, and expiration claims.
* JWTs must be signed with a secure secret or private key.
* Token expiration should be enforced and configurable.
* Refresh token support may be implemented separately with secure storage.
* Invalid or expired JWTs must result in `401 Unauthorized` responses.
* JWT claims must be validated on every protected request.

## 4. Password Encryption using BCrypt

* Passwords must be hashed with BCrypt before persistence.
* Use a strong work factor appropriate for the deployment environment.
* Salt is managed by the BCrypt algorithm, ensuring unique hashes per password.
* Passwords are never stored or logged in plain text.
* Password verification is performed using BCrypt compare operations.

## 5. Session Security

* Authenticated sessions are represented by JWTs rather than server-side session state.
* Inactivity timeout must be enforced after 30 minutes.
* Sensitive actions require fresh authentication if the session is stale.
* JWT storage must be secure; prefer HTTP-only cookies or secure client storage patterns.
* Logout operations should invalidate client-side tokens and clear local session state.

## 6. Authorization & Role Permissions

* The system implements role-based access control for Guest, User, Student, Tutor, and Admin roles.
* APIs and UI features are restricted according to role permissions.
* Admin endpoints must only be accessible to Admin role users.
* Tutors are authorized to manage their own profile, courses, schedules, and verification data.
* Students are authorized to manage their own bookings, reviews, job posts, and favorites.
* Unauthorized access must return `403 Forbidden`.

## 7. API Security

* All APIs must validate authentication and authorization before executing business logic.
* Input must be validated and sanitized at the API boundary.
* Use HTTPS for all API traffic.
* Sensitive data should not be exposed in API responses.
* Implement rate limiting on authentication and payment-related endpoints.
* Protect callback endpoints using signatures or secret validation.

## 8. HTTPS/TLS Requirements

* All web and API traffic must use HTTPS/TLS.
* TLS should be configured with strong cipher suites and protocols.
* Redirect HTTP requests to HTTPS.
* API clients must reject invalid certificates.
* Sensitive tokens and credentials must only be transmitted over encrypted channels.

## 9. VNPay Security Requirements

* VNPay payment requests must be signed and validated using checksum mechanisms.
* VNPay callbacks must be verified for authenticity before processing.
* Payment amount and booking details must be validated against internal records.
* Failed or suspicious callback payloads must be rejected and logged.
* Payment webhooks should be protected by shared secret or checksum signature.

## 10. File Upload Security

* File uploads are limited to 20MB per material.
* Accept only permitted file types for materials and verification documents.
* Validate file metadata and content type on the server side.
* Store uploads in a secure cloud storage location, not directly on the application server.
* Generate secure download URLs for file access.
* Scan or sanitize uploaded files if possible to reduce malware risk.

## 11. Cloud Storage Security

* Files are stored in an external cloud storage service with restricted access.
* Access to stored files uses expiring or signed URLs.
* File URLs must not be predictable or publicly accessible without authorization.
* Upload credentials and storage keys should be managed as secrets.
* Access control checks must be applied before generating file download links.

## 12. WebSocket Security

* WebSocket connections require JWT authentication during handshake.
* Only authenticated users may establish chat sessions.
* Verify user membership in chat conversations before message delivery.
* Protect WebSocket endpoints from unauthorized access and replay attacks.
* Handle connection drops gracefully and revalidate tokens on reconnection.

## 13. OTP Verification Security

* OTP codes must be generated securely and stored in hashed or protected form.
* OTPs must expire after a short configured window.
* OTP codes are one-time use only and invalidated after verification.
* OTP delivery must be tracked and retries limited.
* OTP errors should not leak whether an account exists beyond general failure.

## 14. Token Expiration Handling

* JWT tokens should include an expiration timestamp (`exp`).
* API middleware must reject expired tokens.
* Tokens should be renewed or reissued after expiration through a secure flow.
* Sessions should require reauthentication after extended idle periods.

## 15. Secure Download URLs

* Use signed, time-limited URLs for downloading course materials and verification files.
* Download URLs should expire shortly after issuance.
* Verify user authorization before generating a download URL.
* Do not expose direct storage paths in API responses.

## 16. Input Validation

* Validate all inputs at the boundary before processing.
* Enforce data types, required fields, string lengths, numeric ranges, and permitted values.
* Use server-side validation in addition to client-side checks.
* Reject malformed or unexpected input with `400 Bad Request`.

## 17. SQL Injection Prevention

* Use parameterized queries or ORM query builders for database access.
* Never concatenate user input directly into SQL statements.
* Sanitize and validate query parameters used in filters and search.
* Apply least privilege to the database user account.

## 18. XSS Prevention

* Escape user-generated content before rendering it in the frontend.
* Sanitize rich text or comment inputs where displayed.
* Implement Content Security Policy (CSP) headers if possible.
* Do not render raw HTML from untrusted sources.

## 19. CSRF Prevention

* Use anti-CSRF tokens for state-changing operations if cookies are used for authentication.
* Validate CSRF tokens on server-side for form submissions and API requests.
* Require same-site cookie settings for JWT cookies if applicable.
* Limit sensitive operations to authenticated API calls only.

## 20. Rate Limiting

* Apply rate limiting to authentication, OTP, payment, and booking endpoints.
* Protect against brute force login and OTP abuse.
* Provide user-friendly error responses when rate limits are exceeded.
* Monitor rate limit events for suspicious activity.

## 21. Error Handling Security

* Do not expose sensitive internal details in error messages.
* Return generic error messages for authentication and authorization failures.
* Include error codes and user-friendly guidance.
* Log full error details internally for investigation.
* Avoid leaking whether a specific email/account exists during auth failure responses.

## 22. Logging & Monitoring

* Log authentication events, payment transactions, booking changes, admin actions, and critical errors.
* Monitor failed login attempts and OTP verification failures.
* Track VNPay callback validation failures and suspicious payment activity.
* Log authorization denials and access control violations.
* Use monitoring and alerting for service failures and security incidents.

## 23. Summary

The TutorFinder security specification enforces secure user authentication, role-based authorization, protected API communication, safe file handling, payment integrity, and runtime monitoring. It aligns with the platform requirements and avoids unrelated technologies.
