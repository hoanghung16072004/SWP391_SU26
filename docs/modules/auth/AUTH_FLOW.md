# Authentication Module Flow Diagram and Details

This document details the user flows and system interactions for the Authentication Module, covering key processes like registration, login, password management, and OTP verification. It aligns with the SRS Use Cases and Screen Details to provide a clear sequence of events.

## 1. Register Account Flow (UC-01)

**Trigger:** Guest submits registration information.

**Actors:** Guest, Register Screen (UI), Backend API (B), Database (DB), Email/SMS Provider (EP)

**Preconditions:** Guest has not already registered with the provided email. The system is operational.

**Main Flow:**
1.  **Guest** enters Full Name, Email, Password, Confirm Password, and selects a Role on the **Register Screen (UI)**.
2.  **UI** performs client-side validation (email format, password strength, password match).
3.  **UI** sends `POST /api/auth/register` with `{fullName, email, password, role}` to **Backend API (B)**.
4.  **B** checks for duplicate email in **Database (DB)**.
5.  **B** creates an inactive `User` record (status: `PendingVerification`) in **DB**.
6.  **B** generates an OTP and sends it to the user's email via **Email/SMS Provider (EP)**.
7.  **B** responds to **UI** with `201 Created` and `{userId, email, status: "PendingVerification"}`.
8.  **UI** displays a success message (e.g., "Registration successful. Please verify your email.") and navigates to the **OTP Verification Screen**.

**Alternative Flow (Email Already Exists):**
1.  **Guest** enters registration details, including an already registered email.
2.  **UI** performs client-side validation.
3.  **UI** sends `POST /api/auth/register` to **B**.
4.  **B** checks for duplicate email in **DB** and finds an existing `User`.
5.  **B** responds to **UI** with `409 Conflict` and error message: "Email already exists."
6.  **UI** displays the error message and suggests login or password recovery.

**Alternative Flow (Invalid OTP):** (Applicable after OTP is sent)
1.  **Guest** enters an incorrect, expired, or previously used OTP on the **OTP Verification Screen**.
2.  **UI** sends `POST /api/auth/verify-otp` with `{email, otp, purpose: "Registration"}` to **B**.
3.  **B** validates the OTP in **DB** and finds it invalid (incorrect, expired, or `IsUsed = true`).
4.  **B** responds to **UI** with `401 Unauthorized` and error message: "Invalid or expired OTP."
5.  **UI** displays the error, and provides an option to request a new OTP.

**Exception Flow (OTP Delivery Failure):**
1.  **Guest** submits registration, and **B** attempts to send OTP via **EP**.
2.  **EP** fails to deliver the OTP (e.g., email service down, invalid email address format detected by EP).
3.  **B** handles the failure from **EP** and responds to **UI** with `500 Internal Server Error` or specific `400 Bad Request` related to OTP sending and error message: "Unable to send OTP. Please try again later."
4.  **UI** displays the error and offers a retry option.

**Validation Flow:**
*   **Client-side:** Email format, password strength (min 8 chars, uppercase, lowercase, number, special char), password confirmation match, role selection (non-empty).
*   **Server-side:** Email uniqueness, password hashing (BCrypt), OTP generation and storage, account status management.

**API Interaction Flow:**
*   `POST /api/auth/register`: Initiates user creation and OTP sending.
*   `POST /api/auth/verify-otp`: Activates user account upon successful OTP validation.

**Token/Session Behavior:**
*   No JWT token is issued until after successful OTP verification and subsequent login.
*   Registration creates an `inactive` user record without an active session.

**Redirect Behavior:**
*   Successful registration redirects to the OTP Verification Screen.
*   Successful OTP verification (for registration) redirects to the Login Screen or directly to Dashboard if seamless login is implemented after activation.

**Security Checkpoints:**
*   **Password Policy:** Enforced on both client and server (VR-2).
*   **Unique Email:** Server-side check prevents duplicate accounts (FR-4, VR-1).
*   **OTP Security:** Time-limited and single-use (VR-3).
*   **HTTPS:** All API communication is over HTTPS (NFR-3).

## 2. OTP Verification Flow (UC-04)

**Trigger:** User submits an OTP for account activation or password reset.

**Actors:** User, OTP Verification Screen (UI), Backend API (B), Database (DB)

**Preconditions:** An OTP has been successfully issued for the user and purpose (registration or password reset). The OTP is not yet expired or used.

**Main Flow:**
1.  **User** opens the **OTP Verification Screen (UI)**.
2.  **User** enters the received OTP.
3.  **UI** sends `POST /api/auth/verify-otp` with `{email, otp, purpose}` to **B**.
4.  **B** retrieves the OTP record from **DB** using `email` and `purpose`.
5.  **B** validates the `Code`, `ExpiresAt`, and `IsUsed` status of the OTP record.
6.  If valid, **B** marks the OTP as `IsUsed = true` in **DB**.
7.  **B** performs the requested action based on `purpose`:
    *   If `purpose == "Registration"`: **B** updates `User.Status` to `Active` in **DB**.
    *   If `purpose == "PasswordReset"`: **B** allows the user to proceed to set a new password.
8.  **B** responds to **UI** with `200 OK` and `{message: "OTP verified."}`.
9.  **UI** displays a success message and proceeds with the original workflow (e.g., navigate to Login or New Password screen).

**Alternative Flow (OTP Expired):**
1.  **User** enters an OTP that has exceeded its `ExpiresAt` timestamp.
2.  **B** validates the OTP and determines it is expired.
3.  **B** responds to **UI** with `401 Unauthorized` and error message: "OTP has expired."
4.  **UI** displays the error and offers an option to request a new OTP.

**Alternative Flow (OTP Already Used):**
1.  **User** attempts to use an OTP where `IsUsed = true`.
2.  **B** validates the OTP and determines it has already been used.
3.  **B** responds to **UI** with `401 Unauthorized` and error message: "OTP has already been used."
4.  **UI** displays the error.

**Exception Flow (System Error during Validation):**
1.  **B** encounters an internal error during OTP validation or database update.
2.  **B** responds to **UI** with `500 Internal Server Error` and error message: "OTP verification failed due to system error. Please try again later."
3.  **UI** displays the error.

**Validation Flow:**
*   **Client-side:** OTP format (e.g., 6-digit number).
*   **Server-side:** OTP correctness, expiry check, single-use check, associated user and purpose validity.

**API Interaction Flow:**
*   `POST /api/auth/verify-otp`: Main API for OTP validation.

**Token/Session Behavior:**
*   No JWT token is directly involved in the `verify-otp` process itself, but successful verification enables subsequent login or password reset, which can lead to token issuance.

**Redirect Behavior:**
*   Successful registration OTP verification redirects to Login Screen or Dashboard.
*   Successful password reset OTP verification redirects to the Change Password / Set New Password screen.

**Security Checkpoints:**
*   **OTP Lifetime:** Strict adherence to `ExpiresAt` and `IsUsed` flags (VR-3).
*   **Brute-Force Protection:** Rate limiting on `verify-otp` endpoint to prevent guessing attacks.
*   **Purpose-Specific:** OTPs are validated for the correct `purpose` to prevent cross-purpose misuse.

## 3. Login Flow (UC-02)

**Trigger:** User submits login credentials.

**Actors:** User, Login Screen (UI), Backend API (B), Database (DB)

**Preconditions:** User has a verified and active TutorFinder account. The system is operational.

**Main Flow:**
1.  **User** enters Email and Password on the **Login Screen (UI)**.
2.  **UI** performs client-side validation (email format, password non-empty).
3.  **UI** sends `POST /api/auth/login` with `{email, password}` to **B**.
4.  **B** retrieves `User` record from **DB** by `email`.
5.  **B** compares the provided password with `User.PasswordHash` using BCrypt.
6.  **B** checks `User.Status` to ensure the account is `Active`.
7.  If credentials are valid and account is active, **B** generates a JWT containing `UserId` and `Role`.
8.  **B** responds to **UI** with `200 OK` and `{token, expiresAt, user: {userId, role}}`.
9.  **UI** securely stores the JWT (e.g., HTTP-only cookie or local storage).
10. **UI** redirects **User** to the Dashboard or default Home Page.

**Alternative Flow (Invalid Credentials):**
1.  **User** enters incorrect email or password.
2.  **B** responds to **UI** with `401 Unauthorized` and error message: "Invalid email or password."
3.  **UI** displays the error.
4.  **B** logs the failed login attempt (for brute-force detection).

**Alternative Flow (Inactive/Unverified Account):**
1.  **User** attempts to log in with an email/password belonging to an account with `Status: "PendingVerification"` or `"Inactive"`.
2.  **B** responds to **UI** with `401 Unauthorized` and error message: "Account is not verified." or "Account is inactive."
3.  **UI** displays the error and prompts the user to complete OTP verification if applicable.

**Exception Flow (Account Locked):**
1.  After multiple failed login attempts, the **User** account is temporarily locked (by **B**).
2.  **B** responds to **UI** with `401 Unauthorized` and error message: "Too many login attempts. Account locked. Please try again later."
3.  **UI** displays the lockout message.

**Validation Flow:**
*   **Client-side:** Email format, password non-empty.
*   **Server-side:** Email existence, password correctness (BCrypt comparison), account `Status` check, brute-force protection logic.

**API Interaction Flow:**
*   `POST /api/auth/login`: Main API for user authentication.

**Token/Session Behavior:**
*   Successful login issues a JWT (`token`) with an `expiresAt` timestamp.
*   JWT is used for all subsequent authenticated requests by the client (sent in `Authorization: Bearer <token>` header).
*   Session invalidation occurs on token expiry or explicit logout (client-side token removal).

**Redirect Behavior:**
*   Successful login redirects to the user's Dashboard or a previously intended page.

**Security Checkpoints:**
*   **Password Hashing:** BCrypt used for secure password storage and verification (NFR-1).
*   **JWT Security:** Tokens are signed, have expiration, and are validated on each protected request (NFR-2, NFR-6).
*   **Brute-Force Protection:** Implemented to prevent guessing passwords.
*   **HTTPS:** All login traffic is over HTTPS (NFR-3).

## 4. Forgot Password Flow (UC-03)

**Trigger:** User selects the "Forgot Password" option.

**Actors:** User, Forgot Password Screen (UI), Backend API (B), Database (DB), Email/SMS Provider (EP)

**Preconditions:** User has a registered email address in the system. The system is operational.

**Main Flow:**
1.  **User** clicks the "Forgot Password" link/button, navigating to the **Forgot Password Screen (UI)**.
2.  **User** enters their registered email address on the **UI**.
3.  **UI** performs client-side validation (email format).
4.  **UI** sends `POST /api/auth/forgot-password` with `{email}` to **B**.
5.  **B** validates the email and retrieves the associated `User` from **DB**.
6.  **B** generates an OTP and sends it to the user\"s email via **EP**.
7.  **B** responds to **UI** with `200 OK` and `{message: "OTP sent to email."}`.
8.  **UI** displays a success message and navigates to the **OTP Verification Screen** (with `purpose: "PasswordReset"`).

**Alternative Flow (Email Not Registered):**
1.  **User** enters an email address not found in **DB**.
2.  **B** responds to **UI** with `404 Not Found` or `400 Bad Request` and error message: "Email not registered."
3.  **UI** displays the error, but should not reveal whether the email exists for security reasons (e.g., "If the email is registered, an OTP has been sent.").

**Exception Flow (OTP Sending Failure):**
1.  **B** attempts to send OTP via **EP**, but **EP** fails.
2.  **B** responds to **UI** with `500 Internal Server Error` and error message: "Unable to send OTP. Please try again later."
3.  **UI** displays the error.

**Validation Flow:**
*   **Client-side:** Email format.
*   **Server-side:** Email existence (without revealing directly on UI for security), OTP generation and storage, rate limiting for OTP requests.

**API Interaction Flow:**
*   `POST /api/auth/forgot-password`: Initiates the password reset process by sending an OTP.
*   `POST /api/auth/verify-otp`: Validates the OTP (part of the overall flow to lead to new password setting).

**Token/Session Behavior:**
*   No active session or JWT is required or generated at this stage.

**Redirect Behavior:**
*   On successful OTP request, redirects to OTP Verification Screen.
*   On successful OTP verification, typically redirects to a dedicated "Set New Password" screen.

**Security Checkpoints:**
*   **Email Privacy:** Error messages should not confirm email existence to prevent enumeration attacks.
*   **OTP Security:** OTP is time-limited and single-use.
*   **Rate Limiting:** Prevents abuse of the OTP sending mechanism.

## 5. Change Password Flow (FR-4)

**Trigger:** Authenticated user initiates password change.

**Actors:** User, Change Password Screen (UI), Backend API (B), Database (DB)

**Preconditions:** User is authenticated (has a valid JWT). The system is operational.

**Main Flow:**
1.  **User** navigates to the **Change Password Screen (UI)** (typically within profile settings).
2.  **User** enters their Current Password, New Password, and Confirms New Password.
3.  **UI** performs client-side validation (new password strength, new password match).
4.  **UI** sends `POST /api/auth/change-password` with `{currentPassword, newPassword}` to **B** (including JWT in `Authorization` header).
5.  **B** verifies the JWT for authentication and authorization.
6.  **B** retrieves the user record from **DB** and verifies the `currentPassword` against `User.PasswordHash` using BCrypt.
7.  **B** validates `newPassword` against complexity rules.
8.  **B** updates `User.PasswordHash` with the BCrypt hash of the `newPassword` in **DB**.
9.  **B** responds to **UI** with `200 OK` and `{message: "Password updated."}`.
10. **UI** displays a success message.

**Alternative Flow (Incorrect Current Password):**
1.  **User** provides an incorrect `currentPassword`.
2.  **B** fails to verify `currentPassword`.
3.  **B** responds to **UI** with `401 Unauthorized` and error message: "Incorrect current password."
4.  **UI** displays the error.

**Alternative Flow (New Password Fails Policy/Mismatch):**
1.  **User** provides a `newPassword` that doesn\"t meet complexity or doesn\"t match the confirmation.
2.  **UI** (client-side) or **B** (server-side) validates the `newPassword`.
3.  **UI** or **B** responds with `400 Bad Request` and error message: "New password does not meet requirements." or "New passwords do not match."
4.  **UI** displays the error.

**Exception Flow (Database Update Failure):**
1.  **B** encounters an error while updating `User.PasswordHash` in **DB**.
2.  **B** responds to **UI** with `500 Internal Server Error` and error message: "Failed to change password due to system error."
3.  **UI** displays the error.

**Validation Flow:**
*   **Client-side:** New password strength, new password confirmation match.
*   **Server-side:** Current password verification, new password complexity, JWT validity.

**API Interaction Flow:**
*   `POST /api/auth/change-password`: Updates the user\"s password.

**Token/Session Behavior:**
*   Requires a valid JWT for authentication. The existing JWT remains valid after password change unless a policy dictates forced re-login.

**Redirect Behavior:**
*   Typically remains on the Change Password screen or redirects back to a Profile Management screen.

**Security Checkpoints:**
*   **Current Password Verification:** Essential to ensure the legitimate user is making the change.
*   **Password Policy:** Enforced for new passwords (VR-2).
*   **HTTPS:** All communication over HTTPS.
*   **Authorization:** Only the authenticated user can change their own password.

## 6. Logout Flow

**Trigger:** Authenticated user initiates logout.

**Actors:** User, UI (any authenticated screen), Backend API (B)

**Preconditions:** User is currently authenticated with a valid JWT. The system is operational.

**Main Flow:**
1.  **User** clicks the "Logout" button/link on **UI**.
2.  **UI** (client-side) removes the stored JWT (e.g., from local storage or clears HTTP-only cookie).
3.  **UI** may send a `POST /api/auth/logout` request to **B** (optional, for server-side token invalidation/blacklist if implemented).
4.  **B** (if `/logout` endpoint exists) invalidates the JWT on the server-side (e.g., adds to a blacklist).
5.  **UI** redirects **User** to the **Login Screen**.

**Alternative Flow (Failed Server-Side Logout):**
1.  If a server-side logout is attempted and fails (e.g., network error, server issues).
2.  **B** responds with an error.
3.  **UI** should still remove the client-side token and redirect to login, prioritizing immediate client-side session termination.

**Validation Flow:**
*   N/A (logout is primarily a client-side action; server-side is for token invalidation).

**API Interaction Flow:**
*   (Optional) `POST /api/auth/logout`: Server-side token invalidation.

**Token/Session Behavior:**
*   Client-side JWT is immediately removed.
*   Server-side, the token becomes effectively invalid due to client-side removal or explicit server-side blacklisting/revocation (if implemented).
*   Any subsequent requests with the old JWT will be rejected by **B** as `401 Unauthorized`.

**Redirect Behavior:**
*   Always redirects to the Login Screen.

**Security Checkpoints:**
*   **Client-side Token Removal:** Essential for immediate session termination.
*   **Server-side Invalidation (Optional but Recommended):** Prevents reuse of tokens before natural expiration.

## 7. JWT Authentication Flow (NFR-2)

**Trigger:** Client makes a request to a protected API endpoint.

**Actors:** Client (UI), Backend API (B)

**Preconditions:** Client has a valid JWT obtained from a successful login. The API endpoint is configured as protected.

**Main Flow:**
1.  **Client** makes an API request (e.g., `GET /api/profile`) to **B**.
2.  **Client** includes the JWT in the `Authorization: Bearer <token>` header.
3.  **B** (via middleware or interceptor) extracts the JWT from the header.
4.  **B** validates the JWT:
    *   Checks if the token is present and correctly formatted.
    *   Verifies the token\"s signature using the secret key.
    *   Checks the `exp` (expiration) claim to ensure the token is not expired.
    *   Checks other claims as needed (e.g., `nbf` - not before).
5.  If the token is valid, **B** extracts user information (e.g., `UserId`, `Role`) from the token\"s payload.
6.  **B** attaches the user information to the request context.
7.  **B** proceeds to process the API request with the authenticated user context.

**Alternative Flow (Missing/Malformed Token):**
1.  **Client** sends a request to a protected endpoint without a token or with a malformed token.
2.  **B** fails token extraction/validation.
3.  **B** responds with `401 Unauthorized` and error message: "Missing or malformed authorization token."
4.  **Client** should typically redirect to the Login Screen.

**Alternative Flow (Expired Token):**
1.  **Client** sends a request with an expired JWT.
2.  **B** validates the token and finds the `exp` claim indicates it\"s past expiration.
3.  **B** responds with `401 Unauthorized` and error message: "Token expired."
4.  **Client** should prompt for re-login.

**Alternative Flow (Invalid Signature):**
1.  **Client** sends a request with a JWT that has been tampered with or signed with an incorrect key.
2.  **B** fails signature verification.
3.  **B** responds with `401 Unauthorized` and error message: "Invalid token signature."

**Validation Flow:**
*   **Server-side:** Token presence, format, signature, expiration, and other claims.

**API Interaction Flow:**
*   Implicit for all protected APIs.

**Token/Session Behavior:**
*   Stateless on the server-side; client manages token lifecycle.
*   Token expiration (NFR-6) automatically terminates the effective session.

**Redirect Behavior:**
*   On `401 Unauthorized`, client typically redirects to Login.

**Security Checkpoints:**
*   **Signature Verification:** Prevents token tampering.
*   **Expiration Check:** Ensures tokens are not used indefinitely.
*   **Secure Transmission:** JWT always sent over HTTPS (NFR-3).

## 8. Role Authorization Flow (FR-7, NFR-4)

**Trigger:** Authenticated user attempts to access a feature or resource requiring specific roles.

**Actors:** Authenticated User, Backend API (B), Database (DB), Frontend UI (UI)

**Preconditions:** User is authenticated via JWT, and their `Role` is available in the request context. The system is operational.

**Main Flow (Backend Authorization):**
1.  **Authenticated User** (via **UI**) makes a request to a protected API endpoint (e.g., `POST /api/admin/users`, which requires `Admin` role).
2.  **B** receives the request and, after JWT authentication, retrieves the `User.Role` from the JWT payload.
3.  **B** (via an authorization middleware or service) checks if the `User.Role` has the necessary permissions for the requested endpoint/action (referencing `docs/12_ROLE_PERMISSION_MATRIX.md`).
4.  If authorized, **B** processes the request.
5.  If not authorized, **B** responds with `403 Forbidden` and error message: "Insufficient permissions."

**Main Flow (Frontend Authorization - UI Hiding):**
1.  **UI** receives user information, including `Role`, after login.
2.  **UI** dynamically renders or hides navigation links, buttons, or entire sections based on the user\"s `Role` (e.g., hides "Admin Dashboard" link for non-admin users).
3.  **User** only sees available actions, reducing unauthorized attempts.

**Alternative Flow (Unauthorized Attempt):**
1.  A **Student User** attempts to access an Admin-only endpoint (e.g., directly manipulates the URL or modifies client-side code).
2.  **B**\"s authorization check (step 3-5 in Backend Flow) identifies the `Student` role does not have `Admin` permissions.
3.  **B** responds with `403 Forbidden`.
4.  **UI** displays an "Access Denied" message.

**Validation Flow:**
*   **Server-side:** `User.Role` against defined `docs/12_ROLE_PERMISSION_MATRIX.md` rules for each protected resource.

**API Interaction Flow:**
*   Implicit for all protected APIs, where the backend authorization layer intercepts requests after authentication.

**Token/Session Behavior:**
*   The `Role` claim within the JWT is the primary source of truth for authorization decisions.

**Redirect Behavior:**
*   On `403 Forbidden`, the UI typically displays an error message or redirects to an unauthorized access page.

**Security Checkpoints:**
*   **Server-Side Enforcement:** Authorization must *always* be enforced on the backend; client-side UI hiding is a UX feature, not a security control.
*   **Least Privilege:** Users (and roles) should only be granted the minimum necessary permissions.
*   **Role Matrix Adherence:** Strict implementation of the `docs/12_ROLE_PERMISSION_MATRIX.md`.

---

This `AUTH_FLOW.md` document provides a detailed, step-by-step breakdown of all authentication-related user and system flows within the TutorFinder platform, adhering to existing documentation and production-level detail requirements.



