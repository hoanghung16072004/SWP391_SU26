# Authentication Module Screen Details Specification

This document defines the screen-level specifications for key Authentication Module UI pages, extracted strictly from `docs/13_SCREEN_DETAILS.md` and informed by `AUTH_SPEC.md` and `AUTH_FLOW.md`. It covers Login, Register, Forgot Password, Change Password, and OTP Verification screens, detailing their purpose, UI components, validation, API integrations, and behavioral aspects.

## 1. Design Principles (General for Authentication Screens)

Based on `docs/13_SCREEN_DETAILS.md`:
*   **Color Palette:** Symmetrical black and white (`DESIGN.md`).
*   **Primary Buttons:** Black (`#000000`) with white text, `button-primary` style.
*   **Secondary Buttons:** White on white with subtle borders (`button-secondary`).
*   **Input Fields:** `text-input` or `text-input-on-soft` style, light gray background, 8px rounded corners.
*   **Form Cards:** `card-elevated` style, 16px rounded corners, 24px padding.
*   **Typography:** Headlines use `UberMove` (or equivalent) `display-md` / `display-lg`. Body text uses `UberMoveText` / `body-md`, black or gray color.
*   **Layout:** Forms within an elevated white card, centered on the screen. Mobile: card occupies 100% width with 24px padding. Desktop: card fixed at 420px width, centered.
*   **Spacing:** 16–24px vertical spacing between sections.
*   **Localization:** Use clear, gentle Vietnamese language. Support multilingual content (NFR-18).
*   **Minimalist Design:** Avoid excessive colors; one black accent for CTA, one link blue accent for in-line links.

## 2. Screen Specifications

### 2.1 LoginPage (Screen Name: Login)

**Purpose:** Authenticate existing users and establish a secure session (UC-02).

**UI Sections:**
*   Header: "Đăng nhập vào TutorFinder" (typography.display-md)
*   Subtitle: "Mở khóa lịch học, tìm gia sư và quản lý đặt lịch của bạn." (typography.body-lg)
*   Login Form
*   Navigation Links

**Components:**
*   **Form Fields:**
    *   Email input (`name@example.com` placeholder, `text-input`)
    *   Password input (with hide/show toggle, `text-input`)
*   **Checkbox:** `Ghi nhớ đăng nhập` (optional, for persistent login if refresh tokens are implemented).
*   **Buttons:**
    *   `Đăng nhập` (button-primary, black background, white text)
    *   `Quên mật khẩu?` (link)
    *   `Chưa có tài khoản? Đăng ký ngay` (link)

**Validation Rules:**
*   **Client-side:** Email format valid, Password non-empty.
*   **Server-side (API):** Email and Password required. Verifies credentials against `Users` table, checks `User.Status` (Active/Verified) (AUTH_FLOW - Login).

**Button Actions:**
*   `Đăng nhập`: Submits credentials to `POST /api/auth/login`.
*   `Quên mật khẩu?`: Navigates to `ForgotPasswordPage`.
*   `Đăng ký ngay`: Navigates to `RegisterPage`.

**API Integrations:** `POST /api/auth/login` (primary).

**Loading States:** Displays a loading spinner or disables the Login button during API submission.

**Empty States:** N/A for this screen, as it always expects user input.

**Error Handling:**
*   Displays in-line errors (e.g., `Email không hợp lệ.`, `Vui lòng nhập mật khẩu.`).
*   Shows small, black alert on white background for server errors (e.g., `Email hoặc mật khẩu không đúng.`, `Tài khoản chưa được xác thực.`, `Too many login attempts. Please try again later.`).
*   Error codes: `400 Bad Request`, `401 Unauthorized` (AUTH_API - Login).

**Success Handling:** Upon successful login, no inline message, but redirects to Dashboard or Home page (AUTH_FLOW - Login).

**Responsive Behavior:**
*   Mobile: Form card occupies 100% width, with 24px padding.
*   Desktop: Form card fixed at 420px width, centered.

**Navigation Behavior:**
*   From Landing/Guest screens -> Login.
*   On success -> Dashboard or Home Page.
*   `Forgot Password` link -> `ForgotPasswordPage`.
*   `Register` link -> `RegisterPage`.

**Role Behavior:** Accessible to `Guest` users.

**Accessibility Considerations:**
*   Clear labels for input fields.
*   Keyboard navigation support.
*   Screen reader compatibility for error messages and interactive elements.

**Security Considerations:**
*   Password input hides characters.
*   Error messages do not reveal specific details that could aid attackers (e.g., "Email does not exist").
*   Client-side JWT storage must be secure.
*   HTTPS enforcement for all traffic.

### 2.2 RegisterPage (Screen Name: Register)

**Purpose:** Allow Guests to create a new TutorFinder account and initiate OTP email verification (UC-01).

**UI Sections:**
*   Header: "Tạo tài khoản TutorFinder" (typography.display-md)
*   Subtitle: "Bắt đầu tìm gia sư, đặt lịch và quản lý học tập của bạn."
*   Registration Form
*   Navigation Link

**Components:**
*   **Form Fields:**
    *   Full Name input
    *   Email input
    *   Password input
    *   Confirm Password input
    *   Role selector (`Học sinh/Phụ huynh` or `Gia sư` - `button-tab-translucent` or pill selector).
*   **Buttons:**
    *   `Đăng ký` (button-primary)
*   **Link:** `Đã có tài khoản? Đăng nhập`

**Validation Rules:**
*   **Client-side (real-time):** Full Name non-empty, Email format valid, Password strength (min 8 chars, uppercase, lowercase, number, special char), Password and Confirm Password match, Role selected.
*   **Server-side (API):** Email uniqueness, password policy enforcement (AUTH_FLOW - Register).

**Button Actions:**
*   `Đăng ký`: Submits registration data to `POST /api/auth/register`.
*   `Đã có tài khoản? Đăng nhập`: Navigates to `LoginPage`.

**API Integrations:** `POST /api/auth/register` (primary), then `POST /api/auth/verify-otp` (subsequent screen).

**Loading States:** Disables Register button and shows loading indicator during API submission.

**Empty States:** N/A.

**Error Handling:**
*   Displays in-line validation errors (e.g., `Email đã tồn tại.`, `Mật khẩu và xác nhận mật khẩu không khớp.`, `Mật khẩu phải có ít nhất 8 ký tự.`, `Vui lòng chọn vai trò.`).
*   Error codes: `400 Bad Request`, `409 Conflict` (AUTH_API - Register).

**Success Handling:** Displays "Registration successful. Please verify your email." message and redirects to `OTPVerificationPage` (AUTH_FLOW - Register).

**Responsive Behavior:** Follows general design principles (mobile full width, desktop fixed width).

**Navigation Behavior:**
*   From Login/Guest screens -> Register.
*   On success -> `OTPVerificationPage`.
*   `Đã có tài khoản? Đăng nhập` link -> `LoginPage`.

**Role Behavior:** Accessible to `Guest` users.

**Accessibility Considerations:** Similar to Login page, with emphasis on clear password strength hints and role selection.

**Security Considerations:**
*   Password hashing on server-side.
*   Email uniqueness enforcement.
*   OTP mechanism for verification.

### 2.3 ForgotPasswordPage (Screen Name: ForgotPassword)

**Purpose:** Allow users to initiate the password reset process by requesting an OTP (UC-03).

**UI Sections:**
*   Header: "Quên mật khẩu" (typography.display-md)
*   Subtitle: "Nhập email để nhận mã OTP đặt lại mật khẩu." (typography.body-lg)
*   Form for Email Input
*   Navigation Link

**Components:**
*   **Form Field:** Email input
*   **Button:** `Gửi mã OTP` (button-primary)
*   **Link:** `Quay lại Đăng nhập`

**Validation Rules:**
*   **Client-side:** Email format valid.
*   **Server-side (API):** Email format valid. (Should not explicitly reveal if email is unregistered to prevent enumeration attacks) (AUTH_API - Forgot Password).

**Button Actions:**
*   `Gửi mã OTP`: Submits email to `POST /api/auth/forgot-password`.
*   `Quay lại Đăng nhập`: Navigates to `LoginPage`.

**API Integrations:** `POST /api/auth/forgot-password` (primary), then `POST /api/auth/verify-otp` (subsequent screen).

**Loading States:** Displays loading state when sending OTP.

**Empty States:** N/A.

**Error Handling:**
*   Displays in-line validation error (e.g., `Email không hợp lệ.`).
*   Displays error for OTP sending failure (e.g., `Không thể gửi mã OTP. Vui lòng thử lại sau.`).
*   For unregistered emails, a generic success message is preferred, or a carefully worded error that doesn\"t confirm existence (e.g., `Email chưa được đăng ký.` is acceptable if carefully managed for enumeration). Error codes: `400 Bad Request`, `404 Not Found` (AUTH_API - Forgot Password).

**Success Handling:** Displays success message ("OTP sent...") and redirects to `OTPVerificationPage` with purpose `PasswordReset` (AUTH_FLOW - Forgot Password).

**Responsive Behavior:** Follows general design principles.

**Navigation Behavior:**
*   From Login screen -> Forgot Password.
*   On success -> `OTPVerificationPage`.
*   `Quay lại Đăng nhập` link -> `LoginPage`.

**Role Behavior:** Accessible to `Guest` users.

**Accessibility Considerations:** Focus on clear instructions and feedback for password recovery.

**Security Considerations:**
*   Email enumeration prevention.
*   Rate limiting for OTP requests.
*   HTTPS for all traffic.

### 2.4 ChangePasswordPage

**Purpose:** Allow authenticated users to change their account password (FR-4).

**UI Sections:**
*   Header/Title: "Change Password"
*   Form for password inputs

**Components:**
*   **Form Fields:**
    *   Current Password input
    *   New Password input
    *   Confirm New Password input
*   **Button:** `Change Password` (button-primary)

**Validation Rules:**
*   **Client-side:** New Password strength, New Password and Confirm New Password match.
*   **Server-side (API):** Current Password verification, New Password complexity (AUTH_API - Change Password).

**Button Actions:**
*   `Change Password`: Submits current and new passwords to `POST /api/auth/change-password`.

**API Integrations:** `POST /api/auth/change-password`.

**Loading States:** Disables button during API submission.

**Empty States:** N/A.

**Error Handling:**
*   Displays in-line errors (e.g., "Incorrect current password.", "New password does not meet requirements.", "New passwords do not match.").
*   Error codes: `400 Bad Request`, `401 Unauthorized` (AUTH_API - Change Password).

**Success Handling:** Displays a success message (e.g., "Password updated successfully.").

**Responsive Behavior:** Follows general design principles.

**Navigation Behavior:** Typically accessed from a user's profile or settings page. May remain on the same page or redirect back to profile.

**Role Behavior:** Accessible only to authenticated `User`, `Student`, `Tutor`, `Admin` roles (can only change their own password).

**Accessibility Considerations:** Secure input fields, clear instructions.

**Security Considerations:**
*   Requires current password for verification.
*   New password must meet strength policies.
*   HTTPS for all traffic.

### 2.5 OTPVerificationPage (Screen Name: OTPVerification)

**Purpose:** Verify a one-time password for account activation or password reset confirmation (UC-04).

**UI Sections:**
*   Header/Title: "OTP Verification"
*   Subtitle: Contextual message (e.g., "Please enter the 6-digit code sent to your email `[email]` to verify your account.")
*   Form for OTP Input
*   Resend OTP option

**Components:**
*   **Form Field:** OTP input (e.g., 6-digit numeric input, potentially with masked characters or individual boxes).
*   **Button:** `Verify OTP` (button-primary)
*   **Link/Button:** `Resend OTP`

**Validation Rules:**
*   **Client-side:** OTP format (e.g., 6-digit numeric).
*   **Server-side (API):** OTP correctness, non-expiry, single-use, matching purpose (AUTH_API - Verify OTP).

**Button Actions:**
*   `Verify OTP`: Submits OTP to `POST /api/auth/verify-otp`.
*   `Resend OTP`: Triggers a new OTP request via `POST /api/auth/register` (for registration) or `POST /api/auth/forgot-password` (for password reset).

**API Integrations:** `POST /api/auth/verify-otp` (primary), and re-triggers `POST /api/auth/register` or `POST /api/auth/forgot-password` for resend.

**Loading States:** Disables Verify OTP button during submission. Shows loading state for Resend OTP.

**Empty States:** N/A.

**Error Handling:**
*   Displays in-line errors (e.g., "Invalid OTP format.", "OTP has expired.", "OTP has already been used.").
*   Error codes: `400 Bad Request`, `401 Unauthorized` (AUTH_API - Verify OTP).

**Success Handling:** Displays success message ("OTP verified.") and redirects based on `purpose`: to Login Page (for Registration) or to a Set New Password screen (for Password Reset) (AUTH_FLOW - OTP Verification).

**Responsive Behavior:** Follows general design principles.

**Navigation Behavior:**
*   Accessed from `RegisterPage` or `ForgotPasswordPage`.
*   On successful verification (for registration) -> `LoginPage` or Dashboard.
*   On successful verification (for password reset) -> dedicated "Set New Password" screen.

**Role Behavior:** Accessible to `Guest` and `User` roles (depending on the `purpose`).

**Accessibility Considerations:** Clear instructions for OTP entry, timer display for OTP expiry, audible feedback for errors.

**Security Considerations:**
*   Time-limited OTPs.
*   Single-use OTPs.
*   Rate limiting for OTP submission and resend.
*   HTTPS for all traffic.

---

This `AUTH_SCREEN.md` document provides a comprehensive, production-level specification for the Authentication Module's user interface screens, strictly adhering to the existing `docs/13_SCREEN_DETAILS.md` and related documentation.
