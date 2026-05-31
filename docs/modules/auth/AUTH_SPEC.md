# Authentication Module Specification

This document outlines the detailed requirements for the Authentication Module of the TutorFinder system, focusing on user authentication, authorization, and account management functionalities. This specification is derived strictly from existing project documentation, including the Master Specification, SRS Use Cases, Requirements, API Specification, ERD, Role Permission Matrix, and Screen Details.

## 1. Business Goals

The primary business goals for the Authentication Module are to:
*   **Secure User Access:** Ensure only legitimate and authorized users can access the TutorFinder platform and its features.
*   **Enable Account Management:** Provide robust functionalities for users to register, log in, manage their passwords, and verify their identity.
*   **Support Role-Based Access Control (RBAC):** Implement a flexible authorization system that restricts user actions based on their assigned roles (Guest, Student, Tutor, Admin).
*   **Maintain Data Integrity:** Protect sensitive user information, especially passwords and personal data, against unauthorized access or breaches.
*   **Enhance User Experience:** Offer intuitive and clear authentication flows with appropriate feedback and error handling.

## 2. Authentication Overview

The Authentication Module is a cornerstone of the TutorFinder system, managing user identities and securing access to all platform resources. It integrates several core functionalities:
*   **User Registration:** Allows new users (Guests) to create accounts.
*   **User Login:** Authenticates existing users and establishes secure sessions.
*   **Password Management:** Facilitates forgotten password recovery and authenticated password changes.
*   **OTP Verification:** Provides a second factor of authentication for critical actions like registration and password reset.
*   **JWT-based Session Management:** Utilizes JSON Web Tokens for stateless and scalable authentication across API endpoints.
*   **Role Authorization:** Enforces granular access control based on predefined user roles.

## 3. User Roles and Permissions

The system supports the following roles, each with distinct permissions as defined in `docs/12_ROLE_PERMISSION_MATRIX.md`:
*   **Guest:** Unauthenticated users. Can search tutors, view public profiles, browse courses, and access static pages (About Us, Contact Us). Can initiate registration and password reset flows.
*   **User (Abstract):** A registered account holder. Inherits Guest permissions and can manage their basic profile and change their password.
*   **Student/Parent:** A registered user who learns or hires tutors. Can create booking requests, manage schedules, process payments, submit reviews, create job posts, and view/download learning materials.
*   **Tutor:** A registered user who offers teaching services. Can update their tutor profile, manage teaching schedules, respond to booking requests, manage courses and materials, apply for jobs, and upload verification documents.
*   **Admin:** Has platform management privileges. Can manage users, categories, approve tutor verifications, approve job posts, and manually cancel bookings.

## 4. Authentication Lifecycle

The authentication lifecycle encompasses the entire journey of a user from initial interaction as a Guest to a fully authenticated and authorized user, including:

1.  **Registration (UC-01):** Guest provides full name, email, password, and selects a role. An inactive user record is created, and an OTP is sent for email verification.
2.  **OTP Verification (UC-04):** The user enters the OTP to activate their account or validate a password reset request.
3.  **Login (UC-02):** Registered and active users provide email and password. Upon successful authentication, a JWT is issued.
4.  **Session Management (NFR-6):** The JWT is used for subsequent API requests. Sessions expire after 30 minutes of inactivity, requiring re-authentication.
5.  **Password Management (UC-03, FR-4):** Users can recover forgotten passwords via OTP or change their password when authenticated.
6.  **Logout:** Users can explicitly log out, invalidating their client-side JWT and ending their session.

## 5. Core Authentication Features - Detailed Requirements

### 5.1 Login (UC-02)

*   **Description:** Allows registered users to authenticate with email and password.
*   **Functionality:** Validates credentials, checks account status (active/verified), and issues a JWT upon success.
*   **UI/UX (Screen Details):** Presents Email and Password input fields, Login button, Forgot Password link, and Register link. Displays clear error messages for invalid credentials, unverified accounts, or locked accounts.
*   **API:** `POST /api/auth/login`
*   **Business Rules:** Authentication must use JWT. Repeated failed attempts lead to account lockout.

### 5.2 Logout

*   **Description:** Terminates an authenticated user's session.
*   **Functionality:** Invalidate the client-side JWT token. Server-side session invalidation for JWTs is typically managed by token expiration, though a blacklist or revocation mechanism could be implemented for immediate invalidation if needed (not explicitly defined in current docs, but common practice for security).
*   **UI/UX:** A logout option accessible to authenticated users, typically redirects to the login screen upon successful logout.
*   **Business Rules:** JWT tokens expire after a configurable idle timeout (NFR-6).

### 5.3 Register (UC-01)

*   **Description:** Allows Guests to create a new TutorFinder account.
*   **Functionality:** Collects full name, email, password, and chosen role. Validates input, creates an inactive user record, sends an OTP, and requires OTP verification for activation.
*   **UI/UX (Screen Details):** Presents Full Name, Email, Password, Confirm Password, and Role selector. Provides real-time validation feedback for email format, password strength, and matching passwords. Navigates to OTP Verification screen upon successful submission.
*   **API:** `POST /api/auth/register` (for initial registration), `POST /api/auth/verify-otp` (for account activation).
*   **Business Rules:** Email addresses must be unique and verified with OTP. Passwords must meet complexity requirements (VR-2). Users must accept terms and privacy policy (BC-5).

### 5.4 Forgot Password (UC-03)

*   **Description:** Enables users to reset a forgotten password.
*   **Functionality:** Requests the user\'s registered email, sends an OTP, verifies the OTP, and then allows the user to set a new password.
*   **UI/UX (Screen Details):** Presents an Email input field and a button to request OTP. Upon receiving the OTP, the screen should allow input of the OTP and a new password (with confirmation).
*   **API:** `POST /api/auth/forgot-password` (to request OTP), `POST /api/auth/verify-otp` (to validate OTP), `POST /api/auth/reset-password` (implied for new password submission).
*   **Business Rules:** OTP tokens must be single-use and time-limited (VR-3). New passwords must meet complexity requirements (VR-2).

### 5.5 Change Password (FR-4)

*   **Description:** Allows authenticated users to change their password.
*   **Functionality:** Requires the current password for verification, then accepts and updates to a new password.
*   **UI/UX (Screen Details):** Provides input fields for Current Password, New Password, and Confirm New Password. Displays validation errors for incorrect current password or invalid new password (e.g., mismatch, weak).
*   **API:** `POST /api/auth/change-password`
*   **Business Rules:** Current password must be correct. New password must meet complexity requirements (VR-2) and cannot be the same as the current password.

### 5.6 OTP Verification (UC-04)

*   **Description:** Verifies a one-time password for registration or password reset.
*   **Functionality:** Validates the provided OTP against the stored code, purpose, expiry, and usage status. Activates the associated action (e.g., account activation, password update).
*   **UI/UX (Screen Details):** Presents an OTP input field and options to resend OTP if expired or invalid. Provides clear feedback on OTP validity.
*   **API:** `POST /api/auth/verify-otp`
*   **Business Rules:** OTPs must expire after a short window (VR-3). OTPs are single-use (`IsUsed` flag in `OTPVerifications` table).

### 5.7 JWT Authentication (NFR-2)

*   **Description:** The system uses JSON Web Tokens for stateless authentication and authorization.
*   **Functionality:** Issues a digitally signed JWT upon successful login, containing user ID, role, and expiration. The client includes this token in the `Authorization: Bearer <token>` header for protected API requests. The backend validates the token\'s signature, expiry, and claims.
*   **Session/Token Behavior:**
    *   Tokens are generated on successful login.
    *   Stored securely on the client-side (e.g., HTTP-only cookies or local storage).
    *   Included in `Authorization` header for all protected API calls.
    *   Expired after a configurable idle timeout (30 minutes, NFR-6).
    *   Invalid or expired tokens are rejected, leading to `401 Unauthorized` responses.
*   **API:** All protected API endpoints implicitly use JWT for authentication.
*   **Business Rules:** JWT tokens are required for protected routes. Token expiration must be enforced.

### 5.8 Role Authorization (FR-7, NFR-4)

*   **Description:** Enforces role-based access control (RBAC) to restrict user access to features and data.
*   **Functionality:** Based on the user\'s `Role` extracted from the JWT, the backend authorizes or denies access to specific API endpoints and resources. The frontend also uses the role to conditionally render UI elements or navigation options.
*   **Role Authorization Behavior:**
    *   Each user has a `Role` (Guest, User, Student, Tutor, Admin) stored in the `Users` table.
    *   Permissions are defined in `docs/12_ROLE_PERMISSION_MATRIX.md`.
    *   Backend APIs implement middleware or interceptors to check user role against required permissions for each endpoint.
    *   Unauthorized attempts result in `403 Forbidden` responses.
*   **API:** All API endpoints (some public, most protected).
*   **Business Rules:** Access control is strictly enforced according to the `docs/12_ROLE_PERMISSION_MATRIX.md`.

## 6. Security Requirements

*   **Password Hashing (NFR-1):** All user passwords must be hashed using BCrypt with a strong salt before storage in the `Users.PasswordHash` field.
*   **Secure Token Management (NFR-2, NFR-6):** JWTs must be signed using strong cryptographic algorithms. Tokens must have an expiration time and be invalidated after a configurable idle timeout. Secure client-side storage mechanisms must be used (e.g., HTTP-only cookies if appropriate for the SPA architecture, or secure local storage with proper protections).
*   **HTTPS/TLS Enforcement (NFR-3):** All authentication-related API endpoints and web pages must be served over HTTPS/TLS to protect credentials and tokens during transit.
*   **Brute-Force Protection:** Implement rate limiting and account lockout mechanisms for login and OTP verification attempts to prevent brute-force and dictionary attacks.
*   **Input Sanitization (NFR-6):** All user inputs (email, password, OTP, full name) must be sanitized to prevent common web vulnerabilities like XSS and SQL injection.
*   **Sensitive Data Protection:** Avoid logging raw passwords or OTPs. Encrypt sensitive configuration values (e.g., email service credentials).

## 7. Validation Rules

*   **Email Format (VR-1, IVR-1):** Email addresses must adhere to a valid email format (regex-validated) and be unique across the entire `Users` table.
*   **Password Strength (VR-2, IVR-2):** Passwords must be at least 8 characters long and include a mix of uppercase letters, lowercase letters, numbers, and special characters.
*   **Password Match (IVR-2):** During registration and change password flows, the new password and confirm password fields must match exactly.
*   **OTP Validity (VR-3):** OTP codes must be 6-digit numeric, single-use, and expire after a short, configured time window (e.g., 5 minutes).
*   **Role Selection (IVR-3):** During registration, a valid role (Student, Parent, Tutor) must be selected.
*   **Account Status:** Login attempts should be rejected for `Inactive` or `Suspended` accounts. Account activation requires `PendingVerification` status.

## 8. Authentication Constraints

*   **Unique Email (FR-4, VR-1):** Every user account must be associated with a unique email address.
*   **Password Hashing Algorithm (NFR-1):** BCrypt is the mandated algorithm for password hashing.
*   **JWT for Auth (NFR-2):** JWT is the required authentication mechanism for all protected API endpoints.
*   **OTP for Verification (FR-2):** OTP is mandatory for email verification during registration and password reset.
*   **VNPay Integration (BC-1):** While not directly an authentication constraint, it implies robust payment-related security, requiring a strong authenticated user context.
*   **Terms Acceptance (BC-5):** Users must accept terms and privacy policy during registration.

## 9. Authentication Assumptions

*   Users have reliable internet access to perform authentication steps.
*   Email/SMS providers are available for sending OTPs.
*   The system\'s clock is synchronized for accurate JWT and OTP expiration checks.
*   The frontend securely handles JWT storage and transmission.

## 10. Authentication Dependencies

*   **Database:** Requires access to the `Users` and `OTPVerifications` tables.
*   **Email/SMS Service:** For sending OTPs during registration and password reset.
*   **Cryptographic Library:** For BCrypt hashing and JWT signing/verification.
*   **Frontend UI:** For user interaction and presentation of authentication flows.
*   **Backend API Gateway/Load Balancer:** For SSL/TLS termination and potentially IP-based rate limiting.

## 11. Authentication Business Rules

*   **Login Lockout:** Accounts will be temporarily locked after a configurable number of consecutive failed login attempts.
*   **Password Reset Token Lifetime:** OTPs for password reset have a limited lifespan (e.g., 5 minutes) and are single-use.
*   **Account Activation:** New accounts remain inactive until email verification via OTP is completed.
*   **Role Immutability (Implied):** While not explicitly stated, roles might be immutable or only changeable by Admin after initial registration.
*   **Session Inactivity:** Sessions are terminated after 30 minutes of inactivity (FR-6).

## 12. Error Handling Rules

*   **Clear Error Messages (NFR-17):** Error messages for authentication failures (e.g., invalid credentials, expired OTP, duplicate email) must be specific, user-friendly, and actionable.
*   **Standard HTTP Status Codes:** Use appropriate HTTP status codes:
    *   `400 Bad Request`: For validation errors (e.g., invalid email format, weak password).
    *   `401 Unauthorized`: For invalid credentials, expired JWT, or invalid OTP.
    *   `403 Forbidden`: For unauthorized access attempts (role-based).
    *   `404 Not Found`: For resources not found (e.g., email not registered for password reset).
    *   `409 Conflict`: For duplicate resource creation (e.g., email already exists during registration).
*   **No Sensitive Data in Errors:** Error responses must never expose sensitive information like database errors, stack traces, or internal system details.
*   **Consistent Error Format:** All API error responses should follow a consistent JSON structure (`code`, `message`, `details`).

---

This `AUTH_SPEC.md` provides a comprehensive, production-level overview of the Authentication Module, adhering strictly to the existing documentation and explicitly focusing on the requested features.
