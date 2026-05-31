# Authentication Module API Specification

This document details the REST API endpoints for the Authentication Module, extracted directly from `docs/09_API_SPEC.md` and informed by `AUTH_SPEC.md` and `AUTH_FLOW.md`. It covers registration, login, password management, and OTP verification APIs, including request/response formats, validation rules, and error codes.

## 1. API Conventions

*   **Base URL prefix:** `/api`
*   **Content-Type:** `application/json` (unless specified otherwise, e.g., VNPay callback)
*   **Authorization header:** `Authorization: Bearer <jwt>` (for protected endpoints)
*   **Date/time values:** ISO 8601 strings (e.g., `2026-06-01T12:00:00Z`).
*   **Error Responses:** JSON with `code`, `message`, and optional `details`.
*   **Success Responses:** `200 OK`, `201 Created`.

## 2. Authentication Endpoints

### 2.1 Register

**Endpoint:** `POST /api/auth/register`

**Description:** Register a new user account and initiate OTP verification for email confirmation.

**Authentication:** No (Guest access)

**Authorization Rules:** N/A (public endpoint)

**Request Headers:**
*   `Content-Type: application/json`

**Request Body DTO:**
```json
{
  "fullName": "Nguyen Van A",
  "email": "a@example.com",
  "password": "P@ssw0rd!",
  "role": "Student" // or "Tutor", "Parent"
}
```

**Response DTO (Success):**
```json
{
  "userId": 123,
  "email": "a@example.com",
  "status": "PendingVerification"
}
```

**Success Status Code:** `201 Created`

**Error Responses:**
*   `400 Bad Request`: `code: "VALIDATION_ERROR"`, `message: "Invalid request payload."`, `details: { field: "email", error: "Invalid format." }` (client-side or server-side validation error).
*   `409 Conflict`: `code: "DUPLICATE_EMAIL"`, `message: "Email already exists."` (email is not unique).
*   `500 Internal Server Error`: `code: "OTP_SEND_FAILURE"`, `message: "Unable to send OTP. Please try again later."` (if OTP delivery fails).

**Validation Rules:**
*   `fullName`: Required, non-empty, within acceptable character limits.
*   `email`: Required, valid email format, must be unique across all `Users`.
*   `password`: Required, must meet complexity requirements (min 8 chars, uppercase, lowercase, number, special character).
*   `role`: Required, must be a valid predefined role (e.g., "Student", "Tutor").

**Token Behavior:** No JWT issued at this stage. User is `PendingVerification`.

**Example Request:**
```http
POST /api/auth/register
Content-Type: application/json

{
  "fullName": "Nguyen Van A",
  "email": "nguyenvana@example.com",
  "password": "StrongP@ssw0rd!1",
  "role": "Student"
}
```

**Example Response (Success):**
```json
HTTP/1.1 201 Created
Content-Type: application/json

{
  "userId": 123,
  "email": "nguyenvana@example.com",
  "status": "PendingVerification"
}
```

### 2.2 Login

**Endpoint:** `POST /api/auth/login`

**Description:** Authenticate a user with email and password, returning a JWT for subsequent requests.

**Authentication:** No (Guest access for initial login)

**Authorization Rules:** N/A (public endpoint)

**Request Headers:**
*   `Content-Type: application/json`

**Request Body DTO:**
```json
{
  "email": "a@example.com",
  "password": "P@ssw0rd!"
}
```

**Response DTO (Success):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...", // JWT token
  "expiresAt": "2026-06-01T12:00:00Z",
  "user": {
    "userId": 123,
    "role": "Student"
  }
}
```

**Success Status Code:** `200 OK`

**Error Responses:**
*   `400 Bad Request`: `code: "VALIDATION_ERROR"`, `message: "Email and password are required." `
*   `401 Unauthorized`: `code: "INVALID_CREDENTIALS"`, `message: "Invalid email or password." `
*   `401 Unauthorized`: `code: "ACCOUNT_UNVERIFIED"`, `message: "Account is not verified. Please complete OTP verification." `
*   `401 Unauthorized`: `code: "ACCOUNT_LOCKED"`, `message: "Too many login attempts. Account locked. Please try again later." `

**Validation Rules:**
*   `email`: Required, valid email format.
*   `password`: Required, non-empty.
*   **Server-side:** Verifies email existence, correct password (BCrypt comparison), and active/verified account status.

**Token Behavior:**
*   On successful login, a JWT is issued with `userId` and `role` claims and an `expiresAt` timestamp.
*   The token should be stored securely by the client (e.g., in `localStorage` or `sessionStorage` for SPA, or HTTP-only cookies).
*   The client must include this token in the `Authorization: Bearer <token>` header for all subsequent protected API calls.

**Example Request:**
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "nguyenvana@example.com",
  "password": "StrongP@ssw0rd!1"
}
```

**Example Response (Success):**
```json
HTTP/1.1 200 OK
Content-Type: application/json

{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEyMywicm9sZSI6IlN0dWRlbnQiLCJpYXQiOjE2ODg5NjY0MDAsImV4cCI6MTY4ODk2ODIwMH0.signature",
  "expiresAt": "2026-06-01T12:00:00Z",
  "user": {
    "userId": 123,
    "role": "Student"
  }
}
```

### 2.3 Logout

**Endpoint:** `POST /api/auth/logout` (Optional, primarily client-side token removal for JWT)

**Description:** Invalidates the user\"s current session. While JWTs are stateless, this endpoint can be used for server-side token blacklisting/revocation if implemented, or simply to acknowledge client-side logout.

**Authentication:** Yes (Requires valid JWT for server-side action)

**Authorization Rules:** Any authenticated user.

**Request Headers:**
*   `Authorization: Bearer <jwt>`

**Request Body DTO:** None

**Response DTO (Success):**
```json
{
  "message": "Successfully logged out."
}
```

**Success Status Code:** `200 OK`

**Error Responses:**
*   `401 Unauthorized`: `code: "INVALID_TOKEN"`, `message: "Invalid or expired token." `
*   `500 Internal Server Error`: `code: "LOGOUT_FAILED"`, `message: "Server-side logout failed. Please try again." `

**Validation Rules:** Valid JWT required in `Authorization` header.

**Token Behavior:**
*   **Client-side:** The client should remove the JWT from its storage immediately upon initiating logout.
*   **Server-side:** If implemented, the server adds the token to a blacklist, effectively revoking it before its natural expiration.

**Example Request:**
```http
POST /api/auth/logout
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Example Response (Success):**
```json
HTTP/1.1 200 OK
Content-Type: application/json

{
  "message": "Successfully logged out."
}
```

### 2.4 Forgot Password

**Endpoint:** `POST /api/auth/forgot-password`

**Description:** Initiates the password reset process by sending an OTP to the registered email address.

**Authentication:** No (Guest access)

**Authorization Rules:** N/A (public endpoint)

**Request Headers:**
*   `Content-Type: application/json`

**Request Body DTO:**
```json
{
  "email": "a@example.com"
}
```

**Response DTO (Success):**
```json
{
  "message": "OTP sent to email."
}
```

**Success Status Code:** `200 OK`

**Error Responses:**
*   `400 Bad Request`: `code: "INVALID_EMAIL_FORMAT"`, `message: "Invalid email format." `
*   `404 Not Found`: `code: "EMAIL_NOT_REGISTERED"`, `message: "Email not registered." ` (or a generic message to prevent email enumeration).
*   `500 Internal Server Error`: `code: "OTP_SEND_FAILURE"`, `message: "Unable to send OTP. Please try again later." `

**Validation Rules:**
*   `email`: Required, valid email format. Email does not necessarily have to be registered to return a generic success message to prevent enumeration.

**Token Behavior:** No JWT involved.

**Example Request:**
```http
POST /api/auth/forgot-password
Content-Type: application/json

{
  "email": "forgotpassword@example.com"
}
```

**Example Response (Success):**
```json
HTTP/1.1 200 OK
Content-Type: application/json

{
  "message": "OTP sent to email."
}
```

### 2.5 Change Password

**Endpoint:** `POST /api/auth/change-password`

**Description:** Allows an authenticated user to change their password by providing their current password and a new one.

**Authentication:** Yes (Requires valid JWT)

**Authorization Rules:** User can only change their own password.

**Request Headers:**
*   `Authorization: Bearer <jwt>`
*   `Content-Type: application/json`

**Request Body DTO:**
```json
{
  "currentPassword": "oldPass",
  "newPassword": "NewP@ssw0rd!1"
}
```

**Response DTO (Success):**
```json
{
  "message": "Password updated."
}
```

**Success Status Code:** `200 OK`

**Error Responses:**
*   `400 Bad Request`: `code: "VALIDATION_ERROR"`, `message: "New password does not meet requirements." ` (e.g., complexity, match).
*   `401 Unauthorized`: `code: "INVALID_CURRENT_PASSWORD"`, `message: "Incorrect current password." `
*   `401 Unauthorized`: `code: "INVALID_TOKEN"`, `message: "Invalid or expired token." `
*   `500 Internal Server Error`: `code: "PASSWORD_UPDATE_FAILED"`, `message: "Failed to update password due to system error." `

**Validation Rules:**
*   `currentPassword`: Required, must match the user\"s existing password (BCrypt comparison).
*   `newPassword`: Required, must meet complexity requirements (min 8 chars, uppercase, lowercase, number, special character) and should not be the same as `currentPassword`.

**Token Behavior:** Requires a valid JWT. The existing JWT remains valid after password change unless explicitly revoked or a policy forces re-login.

**Example Request:**
```http
POST /api/auth/change-password
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "currentPassword": "oldPass",
  "newPassword": "NewP@ssw0rd!1"
}
```

**Example Response (Success):**
```json
HTTP/1.1 200 OK
Content-Type: application/json

{
  "message": "Password updated."
}
```

### 2.6 Verify OTP

**Endpoint:** `POST /api/auth/verify-otp`

**Description:** Validates a one-time password for account activation (registration) or password reset confirmation.

**Authentication:** No (Guest access)

**Authorization Rules:** N/A (public endpoint)

**Request Headers:**
*   `Content-Type: application/json`

**Request Body DTO:**
```json
{
  "email": "a@example.com",
  "otp": "123456",
  "purpose": "Registration" // or "PasswordReset"
}
```

**Response DTO (Success):**
```json
{
  "message": "OTP verified."
}
```

**Success Status Code:** `200 OK`

**Error Responses:**
*   `400 Bad Request`: `code: "VALIDATION_ERROR"`, `message: "Invalid OTP format or missing fields." `
*   `401 Unauthorized`: `code: "INVALID_OTP"`, `message: "Invalid or expired OTP." `
*   `401 Unauthorized`: `code: "OTP_ALREADY_USED"`, `message: "OTP has already been used." `
*   `404 Not Found`: `code: "OTP_NOT_FOUND"`, `message: "No pending OTP for this email and purpose." `
*   `500 Internal Server Error`: `code: "VERIFICATION_FAILED"`, `message: "OTP verification failed due to system error." `

**Validation Rules:**
*   `email`: Required, valid email format.
*   `otp`: Required, 6-digit numeric.
*   `purpose`: Required, must be "Registration" or "PasswordReset".
*   **Server-side:** Verifies OTP correctness, non-expiry, and single-use (`IsUsed` flag).

**Token Behavior:** No JWT involved in this process. Successful verification enables subsequent actions (account activation or new password setting).

**Example Request:**
```http
POST /api/auth/verify-otp
Content-Type: application/json

{
  "email": "nguyenvana@example.com",
  "otp": "123456",
  "purpose": "Registration"
}
```

**Example Response (Success):**
```json
HTTP/1.1 200 OK
Content-Type: application/json

{
  "message": "OTP verified."
}
```

### 2.7 Token Refresh (Implicit for JWT)

**Endpoint:** (Not explicitly defined in `docs/09_API_SPEC.md`, but common in JWT architectures)

**Description:** Allows obtaining a new access token (JWT) using a refresh token, without requiring the user to re-enter credentials. This extends the user\"s session while keeping access tokens short-lived.

**Authentication:** Yes (Requires a valid Refresh Token, typically sent in an HTTP-only cookie or separate header).

**Authorization Rules:** Any authenticated user with a valid refresh token.

**Request Headers:**
*   `Content-Type: application/json`
*   (Often) `Cookie: refreshToken=<refresh_token>` or `Authorization: Bearer <refresh_token>`

**Request Body DTO:** (Potentially empty or contains `refreshToken` if not in header/cookie)

**Response DTO (Success):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...", // New JWT access token
  "expiresAt": "2026-06-01T13:00:00Z"
}
```

**Success Status Code:** `200 OK`

**Error Responses:**
*   `401 Unauthorized`: `code: "INVALID_REFRESH_TOKEN"`, `message: "Invalid or expired refresh token." `
*   `401 Unauthorized`: `code: "REFRESH_TOKEN_REVOKED"`, `message: "Refresh token has been revoked." `

**Validation Rules:** Valid refresh token required.

**Token Behavior:**
*   Consumes the refresh token to issue a new, short-lived access token.
*   Refresh tokens typically have a longer lifespan than access tokens and are often one-time use or have rotation policies.

**Example Request (Conceptual):**
```http
POST /api/auth/refresh-token
Content-Type: application/json
Cookie: refreshToken=some_long_refresh_token
```

**Example Response (Conceptual Success):**
```json
HTTP/1.1 200 OK
Content-Type: application/json

{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.new.signature",
  "expiresAt": "2026-06-01T13:00:00Z"
}
```

## 3. JWT Authentication Mechanism

**Description:** All protected API endpoints (`docs/09_API_SPEC.md`) utilize JWT for authenticating and authorizing requests.

**Mechanism:**
1.  **Client-side:** After successful login, the client stores the received JWT and includes it in the `Authorization: Bearer <token>` header for all subsequent requests to protected endpoints.
2.  **Server-side:** An authentication middleware intercepts incoming requests:
    *   It extracts the JWT from the `Authorization` header.
    *   It verifies the token\"s signature using the configured secret key.
    *   It checks the `exp` claim to ensure the token has not expired.
    *   It parses the token payload to extract `userId` and `role`.
    *   If valid, the request proceeds to the appropriate controller/service with the authenticated user context.
    *   If invalid (missing, malformed, expired, invalid signature), the middleware rejects the request with `401 Unauthorized`.

**Token Behavior (Summary):**
*   Issued upon `POST /api/auth/login`.
*   Short-lived (30 minutes, NFR-6).
*   Stateless (server does not need to store session data).
*   Signed to prevent tampering.
*   Contains `userId` and `role` claims for efficient authorization.

## 4. Role Authorization Rules

**Description:** The system enforces role-based access control for all protected API endpoints, strictly following `docs/12_ROLE_PERMISSION_MATRIX.md`.

**Mechanism:**
1.  **Server-side:** After JWT authentication, an authorization middleware or service checks the authenticated user\"s `Role` (from JWT) against the required role(s) for the requested API endpoint or resource.
2.  **Permissions Logic:** The logic determines if the user\"s role (`Student`, `Tutor`, `Admin`, etc.) is permitted to perform the specific HTTP method on the given resource (e.g., only `Admin` can `PUT /api/admin/users/{userId}/status`).
3.  **Denial:** If the user\"s role does not have sufficient permissions, the request is rejected with `403 Forbidden`.

**Authorization Rules (Examples):**
*   `GET /api/admin/users`: Requires `Admin` role.
*   `POST /api/bookings`: Requires `Student` or `Parent` role.
*   `PUT /api/bookings/{bookingId}/status`: Requires `Tutor` (for own bookings) or `Admin` role.
*   `POST /api/auth/register`: Public access (Guest).

**Token Behavior:** The `role` claim within the JWT payload is the single source of truth for authorization decisions.

---

This `AUTH_API.md` document provides a comprehensive, production-level specification for the Authentication Module APIs, adhering strictly to existing API definitions and best practices for RESTful service documentation.
