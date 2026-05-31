# TutorFinder Software Testing Document

## 1. Test Plan

### 1.1 Purpose

This testing document defines the approach and test cases for TutorFinder based on the master requirements. It covers functional, validation, negative, security, booking conflict, payment, OTP verification, role permission, and realtime chat scenarios.

### 1.2 Scope

* Verify authentication and account workflows.
* Validate tutor search and profile discovery.
* Test booking lifecycle and schedule conflict handling.
* Verify VNPay payment processing and transaction handling.
* Validate review submission and display rules.
* Confirm course management and material access control.
* Validate tutor verification and admin approvals.
* Confirm job posting and application workflows.
* Test notifications and real-time chat functionality.

### 1.3 Test Objectives

* Ensure the system fulfills documented functional requirements.
* Confirm data validation rules and business constraints.
* Detect security vulnerabilities in authentication and access control.
* Verify booking conflict prevention and payment verification.
* Validate real-time communication systems operate correctly.

### 1.4 Test Environment

* Web browser environment supporting latest Chrome and Edge.
* Backend services connected to test SQL Server database.
* VNPay sandbox environment.
* Google Calendar test integration.
* WebSocket-enabled chat server.

## 2. Test Strategy

### 2.1 Approach

* Execute manual test cases accompanied by automation-ready tables.
* Test positive and negative scenarios for each use case.
* Use role-based access and session state for permission verification.
* Perform end-to-end flows for booking + payment + review.
* Validate error handling, messages, and edge case behavior.

### 2.2 Test Types

* Functional Testing
* Validation Testing
* Negative Testing
* Security Testing
* Integration Testing (Booking, Payment, Chat)
* Regression Testing
* Usability Testing

## 3. Functional Test Cases

| Use Case ID | Test Case | Preconditions | Test Steps | Expected Result |
|---|---|---|---|---|
| UC-01 | Register a new account | Guest has valid email and password | 1. Open Register screen 2. Enter full name, email, password 3. Submit registration 4. Enter OTP 5. Confirm OTP | Account is created, email verified, user can log in |
| UC-02 | Login with valid credentials | User account exists and is verified | 1. Open Login screen 2. Enter email/password 3. Submit | User is authenticated and redirected to dashboard |
| UC-05 | Update profile information | User is logged in | 1. Open Profile screen 2. Edit profile fields 3. Save changes | Profile is updated and persisted |
| UC-06 | Search tutors by subject and filter | Tutor data exists | 1. Open TutorList 2. Enter subject filter 3. Apply filters | Matching tutors are displayed |
| UC-07 | View tutor profile details | Tutor profile exists | 1. Select tutor from search results 2. Open profile page | Detailed tutor profile and reviews are shown |
| UC-09 | Create a booking request | Student logged in, tutor has availability | 1. Select tutor 2. Choose available slot 3. Submit booking request | Booking is created in Pending status |
| UC-11 | Complete VNPay payment for booking | Booking pending and requires payment | 1. Initiate payment 2. Complete VNPay checkout 3. Return to platform 4. Validate callback | Payment is verified and booking becomes Confirmed |
| UC-13 | Submit tutor review after completion | Booking completed | 1. Open completed session review 2. Enter rating/comment 3. Submit | Review is stored and displayed on tutor profile |
| UC-15 | Upload course material | Tutor logged in with course created | 1. Open material upload 2. Select file <20MB 3. Submit | Material uploaded and accessible to authorized users |
| UC-16 | Submit tutor verification documents | Tutor logged in | 1. Open verification page 2. Upload degree/certificates/video 3. Submit | Verification record is created and pending admin review |
| UC-18 | Create job post | Student logged in | 1. Open CreateJobPost 2. Enter required fields 3. Submit | Job post is created and pending admin approval |

## 4. Validation Test Cases

| Use Case ID | Validation Rule | Preconditions | Test Steps | Expected Result |
|---|---|---|---|---|
| UC-01 | Email uniqueness | Email already exists | 1. Attempt register with existing email 2. Submit | Duplicate email error displayed |
| UC-01 | Password complexity | Weak password entered | 1. Enter password lacking rules 2. Submit | Password policy validation error displayed |
| UC-03 | OTP expiry | OTP expired | 1. Request password reset 2. Wait until OTP expires 3. Submit OTP | OTP expired error displayed |
| UC-09 | Booking in future | Slot in past selected | 1. Choose past time 2. Submit booking | Booking rejected with validation error |
| UC-11 | Payment amount non-negative | Booking amount invalid | 1. Initiate payment for negative amount 2. Submit | Payment request rejected |
| UC-13 | Review eligibility | Booking incomplete | 1. Attempt review before completion | Review submission blocked |
| UC-15 | Material file size | File >20MB | 1. Upload oversized file 2. Submit | Upload rejected with size error |
| UC-16 | Verification file types | Unsupported file type | 1. Upload invalid document type 2. Submit | Upload rejected with invalid file type error |
| UC-18 | Job post required fields | Missing fields | 1. Submit incomplete job post | Validation errors displayed |

## 5. Negative Test Cases

| Use Case ID | Scenario | Preconditions | Test Steps | Expected Result |
|---|---|---|---|---|
| UC-02 | Incorrect password | User account exists | 1. Enter incorrect password 2. Submit | Authentication fails with error message |
| UC-03 | Unregistered email reset | Nonexistent email | 1. Enter unregistered email 2. Submit | Error indicating email not found |
| UC-09 | Schedule conflict | Conflicting booking exists | 1. Select conflicting time slot 2. Submit| Booking rejected due to conflict |
| UC-11 | Payment failure | VNPay returns failure | 1. Initiate payment 2. Simulate VNPay failed response | Booking remains unpaid; error shown |
| UC-13 | Duplicate review | Review already exists | 1. Submit second review for same booking | Duplicate review rejected |
| UC-15 | Unauthorized material download | Non-enrolled student | 1. Attempt download from unauthorized account | Access denied message |
| UC-16 | Invalid verification data | Missing document | 1. Submit incomplete verification | Request rejected with validation error |
| UC-20 | Chat message without auth | Unauthenticated user | 1. Send message through chat API | Request denied with authentication error |

## 6. Security Test Cases

| Test Case | Preconditions | Test Steps | Expected Result |
|---|---|---|---|
| Login brute force protection | Valid user exists | 1. Submit invalid passwords repeatedly 2. Observe response | Account locks or throttles after threshold |
| JWT authorization enforcement | Auth token absent | 1. Access protected endpoint without token | Request denied with 401/403 |
| Password storage | User exists | 1. Inspect database password field | Password stored hashed, not plain text |
| XSS protection | Profile input form | 1. Enter script payload in profile field 2. Save | Payload sanitized or rejected |
| CSRF protection | Authenticated session | 1. Submit form without CSRF token | Request rejected |
| Role access control | Tutor-only action | 1. Student invokes tutor endpoint | Access denied |
| Sensitive data transport | Login page | 1. Observe network requests | Communication occurs only over HTTPS |

## 7. Booking Conflict Test Cases

| Use Case ID | Scenario | Preconditions | Test Steps | Expected Result |
|---|---|---|---|---|
| UC-09 | Student conflict with own booking | Student has existing booking at time X | 1. Request booking at time X 2. Submit | Booking rejected due to student conflict |
| UC-09 | Tutor conflict with own booking | Tutor has existing booking at time X | 1. Request booking for same tutor/time X 2. Submit | Booking rejected due to tutor conflict |
| UC-10 | Tutor reschedule conflict | Tutor reschedules to occupied slot | 1. Propose reschedule to occupied slot 2. Submit | Reschedule rejected |
| UC-09 | Duplicate booking request | Same slot requested twice | 1. Submit identical booking twice | Second request auto-rejected |
| UC-09 | Overlapping schedule | Partially overlapping session | 1. Select slot overlapping existing booking 2. Submit | Conflict error displayed |

## 8. Payment Test Cases

| Use Case ID | Scenario | Preconditions | Test Steps | Expected Result |
|---|---|---|---|---|
| UC-11 | Successful VNPay payment | Booking pending payment | 1. Initiate VNPay flow 2. Complete checkout 3. Return to site | Payment verified and booking confirmed |
| UC-11 | Failed VNPay payment | Booking pending payment | 1. Initiate payment 2. Fail checkout 3. Return | Booking remains pending or cancelled; user notified |
| UC-11 | Callback checksum mismatch | Payment callback receives invalid checksum | 1. Simulate invalid VNPay callback | Payment rejected; booking not confirmed |
| UC-11 | Late callback after cancellation | Booking cancelled before callback | 1. Cancel booking 2. Process callback | Payment logged; booking remains cancelled or refund workflow triggered |
| UC-11 | Transaction duplicate | Same VNPay transaction received twice | 1. Send duplicate callback 2. Process | Duplicate ignored or safely deduplicated |

## 9. OTP Verification Test Cases

| Use Case ID | Scenario | Preconditions | Test Steps | Expected Result |
|---|---|---|---|---|
| UC-01 | Valid OTP registration | OTP generated | 1. Enter correct OTP 2. Submit | Account verified successfully |
| UC-01 | Invalid OTP | OTP generated | 1. Enter wrong OTP 2. Submit | Validation error shown |
| UC-03 | Expired OTP | OTP expired | 1. Submit expired OTP | Expiry error shown; request new OTP |
| UC-03 | Reuse OTP | OTP already used | 1. Submit same OTP twice | Second submission rejected |
| UC-03 | OTP resend | User requests new code | 1. Request resend 2. Enter new OTP | New OTP accepted, old OTP invalidated |

## 10. Role Permission Test Cases

| Use Case ID | Role | Scenario | Preconditions | Test Steps | Expected Result |
|---|---|---|---|---|---|
| UC-05 | Student | Update own profile | Student authenticated | 1. Edit profile 2. Save | Allowed |
| UC-05 | Tutor | Update own tutor profile | Tutor authenticated | 1. Edit tutor info 2. Save | Allowed |
| UC-24 | Student | Access admin screen | Student authenticated | 1. Navigate to admin endpoint | Access denied |
| UC-24 | Tutor | Perform admin action | Tutor authenticated | 1. Attempt user management | Access denied |
| UC-23 | Admin | Approve verification | Admin authenticated | 1. Review pending verification 2. Approve | Allowed |
| UC-18 | Guest | Create job post | Guest unauthenticated | 1. Open create job post | Redirect to login or access denied |

## 11. Realtime Chat Test Cases

| Use Case ID | Scenario | Preconditions | Test Steps | Expected Result |
|---|---|---|---|---|
| UC-20 | Send message online | Both users logged in | 1. Send chat message 2. Receive message | Recipient receives message in realtime |
| UC-20 | Offline recipient | Sender online, recipient offline | 1. Send message 2. Recipient logs in later | Message delivered and visible in history |
| UC-20 | Connection interruption | Active chat open | 1. Disconnect network 2. Reconnect | Chat resumes and unsent messages retry |
| UC-20 | Unauthorized chat access | User not authenticated | 1. Attempt chat send | Request rejected |
| UC-20 | Chat notification | New message received | 1. Send message 2. Check notifications | Notification created and displayed |

## 12. Regression and Coverage

* Test cases are mapped to major use cases and key requirements.
* Regression tests should cover authentication, booking, payment, and role permission flows.
* Automated test scripts should be created for high-risk and frequent-use paths.
* Manual exploratory testing should validate UI behavior and edge cases.

## 13. Test Reporting

* Record test execution status for each case: Pass, Fail, Blocked.
* Capture evidence for failed cases, including screenshots and log details.
* Track defects against use case IDs and related requirement areas.
* Review test outcomes with stakeholders before sign-off.
