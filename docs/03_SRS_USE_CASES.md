# TutorFinder Use Case Specifications

## 1. Introduction

This document describes the major use cases for the TutorFinder system using enterprise-style SRS structure. Each use case includes an identifier, actors, preconditions, triggers, flows, postconditions, business rules, and related screens.

## 2. Use Case List

| Use Case ID | Use Case Name | Primary Actor |
|-------------|-------------------------------|----------------|
| UC-01 | Register Account | Guest |
| UC-02 | Login | User |
| UC-03 | Forgot Password | User |
| UC-04 | Verify OTP | User |
| UC-05 | Manage Profile | User |
| UC-06 | Search Tutors | Student |
| UC-07 | View Tutor Profile | Student |
| UC-08 | Save Favorite Tutor | Student |
| UC-09 | Book Schedule | Student |
| UC-10 | Manage Schedule | Student/Tutor |
| UC-11 | Process Payment | Student |
| UC-12 | View Payment History | Student |
| UC-13 | Send Tutor Review | Student |
| UC-14 | Register Tutor Classes / Create Course | Tutor |
| UC-15 | Upload Learning Materials | Tutor |
| UC-16 | Upload Tutor Verification Documents | Tutor |
| UC-17 | Apply for Tutoring Jobs | Tutor |
| UC-18 | Create Tutor Job Post | Student |
| UC-19 | Manage Job Posts | Student/Tutor/Admin |
| UC-20 | Realtime Chat | Student/Tutor |
| UC-21 | Receive Notifications | User |
| UC-22 | Google Calendar Synchronization | Tutor |
| UC-23 | Admin Approve Tutor Verification | Admin |
| UC-24 | Admin Manage Users and Categories | Admin |

## 3. Detailed Use Cases

### UC-01: Register Account

| Field | Description |
|---|---|
| Use Case ID | UC-01 |
| Use Case Name | Register Account |
| Description | Guest creates a new TutorFinder account and verifies email using OTP. |
| Primary Actor | Guest |
| Supporting Actors | Email/SMS Provider, System |
| Preconditions | Guest has not already registered with the provided email. |
| Trigger | Guest submits registration information. |

#### Main Flow

1. Guest opens the registration screen.
2. Guest enters full name, email, password, and required profile data.
3. System validates email format, password policy, and duplicate email.
4. System creates an inactive user record and sends an OTP.
5. Guest enters the OTP on OTP verification screen.
6. System validates the OTP and activates the account.
7. System redirects the user to the dashboard or login page.

#### Alternative Flow

* 3a. If email is already registered, system displays a duplicate email error and suggests login or password recovery.
* 5a. If OTP is invalid or expired, system prompts the user to request a new code.

#### Exception Flow

* 4a. If OTP delivery fails, the system displays an error and offers a retry option.

#### Postconditions

* User account is created and email is verified.
* User may log in and access permitted features. |

#### Business Rules

* Passwords must meet complexity requirements.
* Email addresses must be unique and verified with OTP.

#### Related Screens

* Register
* OTPVerification
* Login

### UC-02: Login

| Field | Description |
|---|---|
| Use Case ID | UC-02 |
| Use Case Name | Login |
| Description | Registered user authenticates using email and password. |
| Primary Actor | User |
| Supporting Actors | System |
| Preconditions | User has a verified TutorFinder account. |
| Trigger | User submits login credentials. |

#### Main Flow

1. User opens the login screen.
2. User enters email and password.
3. System validates credentials and checks account status.
4. System issues a JWT token and grants access.
5. User lands on the dashboard or default home page.

#### Alternative Flow

* 3a. If credentials are invalid, display an authentication error and allow retry.
* 3b. If account is inactive or unverified, prompt the user to complete OTP verification.

#### Exception Flow

* 3c. If the account is locked due to repeated failed login attempts, inform the user of the lockout and recovery options.

#### Postconditions

* User is authenticated and authorized to access relevant features. |

#### Business Rules

* Authentication must use JWT.
* The system must limit repeated failed login attempts. |

#### Related Screens

* Login
* Profile

### UC-03: Forgot Password

| Field | Description |
|---|---|
| Use Case ID | UC-03 |
| Use Case Name | Forgot Password |
| Description | User initiates password reset through OTP verification. |
| Primary Actor | User |
| Supporting Actors | Email/SMS Provider, System |
| Preconditions | User has a registered email address. |
| Trigger | User selects forgot password option. |

#### Main Flow

1. User selects the Forgot Password link.
2. User enters registered email address.
3. System validates the email and sends an OTP.
4. User enters the OTP and submits a new password.
5. System validates the OTP, password policy, and updates the password.
6. System confirms password reset and prompts the user to log in.

#### Alternative Flow

* 3a. If email is not registered, display an appropriate error.
* 4a. If OTP is invalid or expired, prompt for a new OTP request.

#### Exception Flow

* 5a. If the password reset fails due to system error, prompt the user to retry later.

#### Postconditions

* User password is updated and the user can log in with the new password. |

#### Business Rules

* OTP tokens must be single-use and time-limited.
* Passwords must meet defined complexity rules. |

#### Related Screens

* ForgotPassword
* OTPVerification
* Login

### UC-04: Verify OTP

| Field | Description |
|---|---|
| Use Case ID | UC-04 |
| Use Case Name | Verify OTP |
| Description | User verifies a one-time password for account actions. |
| Primary Actor | User |
| Supporting Actors | Email/SMS Provider, System |
| Preconditions | An OTP has been issued for registration or password reset. |
| Trigger | User submits the OTP on the verification screen. |

#### Main Flow

1. User opens OTP verification screen.
2. User enters the received OTP.
3. System checks the OTP for correctness and expiry.
4. If valid, system authorizes the requested action.
5. System confirms success and proceeds with the original workflow.

#### Alternative Flow

* 3a. If OTP is invalid, system prompts for a retry.
* 3b. If OTP is expired, system allows the user to request a new OTP.

#### Exception Flow

* 3c. If OTP validation cannot complete due to system issues, display an error and offer a retry later.

#### Postconditions

* OTP is consumed and cannot be reused. |

#### Business Rules

* OTPs must expire after a short window.
* OTP cannot be reused. |

#### Related Screens

* OTPVerification
* Register
* ForgotPassword

### UC-05: Manage Profile

| Field | Description |
|---|---|
| Use Case ID | UC-05 |
| Use Case Name | Manage Profile |
| Description | Authenticated user updates their personal or tutor profile. |
| Primary Actor | User |
| Supporting Actors | System |
| Preconditions | User is authenticated. |
| Trigger | User accesses profile management screen. |

#### Main Flow

1. User navigates to the Profile screen.
2. User updates profile fields such as name, avatar, contact details, and biography.
3. If Tutor, user updates tutor-specific details such as subjects, experience, price, and verification status.
4. System validates the input and saves changes.
5. System confirms the update.

#### Alternative Flow

* 2a. If required fields are missing or invalid, system highlights errors.

#### Exception Flow

* 4a. If the save operation fails, display an error and allow retry.

#### Postconditions

* User profile updates are persisted. |

#### Business Rules

* Profile changes must be validated before saving.
* Tutor profile fields must adhere to permitted values. |

#### Related Screens

* Profile
* TutorProfileEdit
* TutorVerification

### UC-06: Search Tutors

| Field | Description |
|---|---|
| Use Case ID | UC-06 |
| Use Case Name | Search Tutors |
| Description | User searches and filters tutors based on qualifications and availability. |
| Primary Actor | Student |
| Supporting Actors | System |
| Preconditions | User is authenticated or browsing as Guest. |
| Trigger | User enters search criteria. |

#### Main Flow

1. User opens the TutorList or AdvancedSearch screen.
2. User provides search keywords and selects filter criteria.
3. System executes search and returns matching tutor profiles.
4. User reviews results and selects a tutor for details.

#### Alternative Flow

* 3a. If no tutors match, system displays a no-results message and suggestions.

#### Exception Flow

* 3b. If search fails due to system error, display an error and allow retry. |

#### Postconditions

* User receives a filtered list of tutors. |

#### Business Rules

* Search results must respect tutor availability and verification status filters. |

#### Related Screens

* TutorList
* AdvancedSearch
* TutorProfile

### UC-07: View Tutor Profile

| Field | Description |
|---|---|
| Use Case ID | UC-07 |
| Use Case Name | View Tutor Profile |
| Description | User views detailed tutor information and course offerings. |
| Primary Actor | Student |
| Supporting Actors | System |
| Preconditions | Tutor profile is available and public. |
| Trigger | User selects a tutor from search results. |

#### Main Flow

1. User opens a tutor profile page.
2. System displays tutor biography, subjects, pricing, reviews, courses, verification status, and schedule availability.
3. User may choose to save the tutor, book a lesson, or view courses.

#### Alternative Flow

* 2a. If the tutor is unverified, the system shows the verification status clearly.

#### Postconditions

* User has access to detailed tutor profile information. |

#### Business Rules

* Only verified profile data is displayed in the verified badge.
* Tutor reviews are shown only after completion of lessons. |

#### Related Screens

* TutorProfile
* TutorReview
* CourseDetail

### UC-08: Save Favorite Tutor

| Field | Description |
|---|---|
| Use Case ID | UC-08 |
| Use Case Name | Save Favorite Tutor |
| Description | Student bookmarks a tutor for future reference. |
| Primary Actor | Student |
| Supporting Actors | System |
| Preconditions | User is authenticated. |
| Trigger | Student selects the save or favorite action on a tutor profile. |

#### Main Flow

1. Student clicks the favorite button on a tutor profile.
2. System adds the tutor to the student’s favorite list.
3. System confirms the tutor has been saved.

#### Alternative Flow

* 2a. If the tutor is already a favorite, system indicates the tutor is already saved.

#### Exception Flow

* 2b. If saving fails, system displays an error and allows retry. |

#### Postconditions

* Tutor is stored in the user's favorites list. |

#### Business Rules

* A tutor can be favorited only once per student. |

#### Related Screens

* TutorProfile
* FavoriteTutor

### UC-09: Book Schedule

| Field | Description |
|---|---|
| Use Case ID | UC-09 |
| Use Case Name | Book Schedule |
| Description | Student requests a tutoring session with a tutor at an available slot. |
| Primary Actor | Student |
| Supporting Actors | Tutor, System |
| Preconditions | Student is authenticated and tutor availability exists. |
| Trigger | Student submits a booking request. |

#### Main Flow

1. Student selects a tutor and chooses an available time slot.
2. System validates the selected slot against existing schedules.
3. System creates a pending booking request.
4. System notifies the Tutor of the booking request.
5. Tutor responds by accepting, rejecting, or rescheduling.
6. System updates booking status accordingly.

#### Alternative Flow

* 2a. If the selected slot conflicts with existing bookings, system rejects the request and prompts the student to choose a different slot.
* 5a. If the Tutor proposes reschedule, the student reviews the alternative slot and accepts or declines.

#### Exception Flow

* 3a. If the booking cannot be created due to system error, display an error and allow retry. |

#### Postconditions

* A booking request is recorded in the system and its status is tracked. |

#### Business Rules

* Duplicate schedules are prohibited.
* Blocked or unavailable schedules cannot be booked. |

#### Related Screens

* Booking
* Schedule
* RequestList
* RequestDetail

### UC-10: Manage Schedule

| Field | Description |
|---|---|
| Use Case ID | UC-10 |
| Use Case Name | Manage Schedule |
| Description | Student or Tutor views and updates learning schedules. |
| Primary Actor | Student/Tutor |
| Supporting Actors | System |
| Preconditions | User is authenticated and has active bookings. |
| Trigger | User accesses the schedule management interface. |

#### Main Flow

1. User opens the schedule or calendar screen.
2. System displays current bookings, accepted sessions, and pending requests.
3. User may cancel, reschedule, or confirm sessions as allowed.
4. System validates any changes and updates the schedule.
5. System notifies the affected participants.

#### Alternative Flow

* 3a. If rescheduling is requested, system validates new availability and confirms with both parties.

#### Exception Flow

* 4a. If schedule update fails, display an error and allow retry. |

#### Postconditions

* Booking statuses and scheduling data are updated. |

#### Business Rules

* Schedule changes must not create conflicts.
* Auto reject duplicated or overlapping bookings. |

#### Related Screens

* Schedule
* TutorSchedule
* TutorScheduleCalendar
* GoogleCalendarSync

### UC-11: Process Payment

| Field | Description |
|---|---|
| Use Case ID | UC-11 |
| Use Case Name | Process Payment |
| Description | Student completes a tutoring booking payment using VNPay. |
| Primary Actor | Student |
| Supporting Actors | VNPay, System |
| Preconditions | Booking request exists and requires payment. |
| Trigger | Student initiates the payment process. |

#### Main Flow

1. Student selects the payment option for a booking.
2. System creates a VNPay payment order and redirects the student to VNPay.
3. Student completes payment on VNPay and is redirected back to the system.
4. System receives VNPay callback and verifies checksum and transaction status.
5. System updates the booking status to confirmed upon successful payment.
6. System records payment history and notifies the student.

#### Alternative Flow

* 4a. If payment verification fails, system marks the booking as unpaid and notifies the student.

#### Exception Flow

* 3a. If the VNPay transaction is interrupted, system marks the booking as pending and allows retry. |

#### Postconditions

* Booking payment status is updated and transaction record is stored. |

#### Business Rules

* Booking is confirmed only after successful VNPay payment verification.
* Payment checksum validation is mandatory. |

#### Related Screens

* Payment
* PaymentProcessing
* PaymentHistory
* Booking

### UC-12: View Payment History

| Field | Description |
|---|---|
| Use Case ID | UC-12 |
| Use Case Name | View Payment History |
| Description | Student views a history of completed payments and transactions. |
| Primary Actor | Student |
| Supporting Actors | System |
| Preconditions | Student is authenticated. |
| Trigger | Student navigates to payment history. |

#### Main Flow

1. Student opens the PaymentHistory screen.
2. System retrieves and displays payment records.
3. Student reviews transaction details.

#### Alternative Flow

* 2a. If no history exists, system displays an empty state message.

#### Exception Flow

* 2b. If retrieving history fails, display an error and allow retry. |

#### Postconditions

* Student can review past payments. |

#### Business Rules

* Payment records must show status, amount, and date. |

#### Related Screens

* PaymentHistory
* Booking

### UC-13: Send Tutor Review

| Field | Description |
|---|---|
| Use Case ID | UC-13 |
| Use Case Name | Send Tutor Review |
| Description | Student submits a review after a completed tutoring session. |
| Primary Actor | Student |
| Supporting Actors | System |
| Preconditions | Lesson or booking has been completed. |
| Trigger | Student chooses to write a review. |

#### Main Flow

1. Student opens the review screen for a completed session.
2. Student enters rating and comments.
3. System validates the review eligibility and checks for duplicates.
4. System saves the review and updates tutor rating aggregates.
5. System confirms submission to the student.

#### Alternative Flow

* 3a. If no completed session exists, system prevents review submission.
* 3b. If a duplicate review is detected, system notifies the student. |

#### Exception Flow

* 4a. If review submission fails, display an error and allow retry. |

#### Postconditions

* Tutor review is recorded and displayed. |

#### Business Rules

* Reviews are allowed only after completed lessons.
* Duplicate reviews are not allowed. |

#### Related Screens

* TutorReview
* TutorProfile

### UC-14: Register Tutor Classes / Create Course

| Field | Description |
|---|---|
| Use Case ID | UC-14 |
| Use Case Name | Register Tutor Classes / Create Course |
| Description | Tutor creates and manages courses or class offerings. |
| Primary Actor | Tutor |
| Supporting Actors | System |
| Preconditions | Tutor is authenticated. |
| Trigger | Tutor navigates to course management. |

#### Main Flow

1. Tutor opens the CourseManagement screen.
2. Tutor enters course title, description, price, and schedule details.
3. System validates course data and saves the new course.
4. System confirms course creation.

#### Alternative Flow

* 2a. If required fields are missing or invalid, system highlights errors.

#### Exception Flow

* 3a. If course creation fails, display an error and allow retry. |

#### Postconditions

* Course is available for listing and student enrollment. |

#### Business Rules

* Course pricing must be a positive number. |

#### Related Screens

* CourseManagement
* CourseList
* CourseDetail

### UC-15: Upload Learning Materials

| Field | Description |
|---|---|
| Use Case ID | UC-15 |
| Use Case Name | Upload Learning Materials |
| Description | Tutor uploads course materials for enrolled students. |
| Primary Actor | Tutor |
| Supporting Actors | System |
| Preconditions | Tutor is authenticated and has at least one course or class. |
| Trigger | Tutor selects material upload. |

#### Main Flow

1. Tutor opens material upload interface.
2. Tutor selects a file and assigns it to a class or course.
3. System validates file size and format.
4. System stores the file securely and links it to the class.
5. System confirms the upload.

#### Alternative Flow

* 3a. If file exceeds 20MB or unsupported type, system rejects the upload and displays an error. |

#### Exception Flow

* 4a. If upload fails, display an error and allow retry. |

#### Postconditions

* Learning material is stored and available to authorized students. |

#### Business Rules

* Material files must not exceed 20MB.
* Only authorized class members can download materials. |

#### Related Screens

* CourseManagement
* TutorClassManagement
* TutorProfile

### UC-16: Upload Tutor Verification Documents

| Field | Description |
|---|---|
| Use Case ID | UC-16 |
| Use Case Name | Upload Tutor Verification Documents |
| Description | Tutor submits documents for verification. |
| Primary Actor | Tutor |
| Supporting Actors | Admin, System |
| Preconditions | Tutor is authenticated. |
| Trigger | Tutor selects verification upload. |

#### Main Flow

1. Tutor opens the TutorVerification screen.
2. Tutor uploads required documents such as degree, certificates, and introduction video.
3. System validates uploaded file types and stores the documents securely.
4. System marks the tutor verification request as pending.
5. Admin reviews and decides on approval. |

#### Alternative Flow

* 3a. If required documents are missing or invalid, system prompts for correction.

#### Exception Flow

* 4a. If the upload fails, display an error and allow retry. |

#### Postconditions

* Tutor verification request is submitted and pending Admin review. |

#### Business Rules

* Tutors must upload degree, certificates, and an introduction video.
* Only verified tutors can apply for tutoring jobs. |

#### Related Screens

* TutorVerification
* AdminVerifyDashboard

### UC-17: Apply for Tutoring Jobs

| Field | Description |
|---|---|
| Use Case ID | UC-17 |
| Use Case Name | Apply for Tutoring Jobs |
| Description | Tutor submits an application for a student’s job post. |
| Primary Actor | Tutor |
| Supporting Actors | System |
| Preconditions | Tutor is authenticated and job post is active. |
| Trigger | Tutor selects apply on a job post. |

#### Main Flow

1. Tutor views the JobBoard or JobDetail screen.
2. Tutor submits an application for the selected job post.
3. System checks for duplicate applications.
4. System saves the application and notifies the student.

#### Alternative Flow

* 3a. If a duplicate application exists, system rejects the new application and informs the tutor. |

#### Exception Flow

* 4a. If application submission fails, display an error and allow retry. |

#### Postconditions

* Tutor application is recorded for the job post. |

#### Business Rules

* Each tutor may submit only one application per job post. |

#### Related Screens

* JobBoard
* JobDetail
* MyJobPosts

### UC-18: Create Tutor Job Post

| Field | Description |
|---|---|
| Use Case ID | UC-18 |
| Use Case Name | Create Tutor Job Post |
| Description | Student creates a job post requesting a tutor. |
| Primary Actor | Student |
| Supporting Actors | Admin, System |
| Preconditions | Student is authenticated. |
| Trigger | Student selects create job post. |

#### Main Flow

1. Student opens the CreateJobPost screen.
2. Student provides job details including subject, grade level, learning method, and location.
3. System validates the job post data.
4. System submits the post for Admin approval.
5. System confirms the submission and notifies the student. |

#### Alternative Flow

* 3a. If required fields are invalid, system displays validation errors. |

#### Exception Flow

* 4a. If submission fails, display an error and allow retry. |

#### Postconditions

* Job post is created and pending Admin approval. |

#### Business Rules

* Job posts require Admin approval before public display. |

#### Related Screens

* CreateJobPost
* MyJobPosts
* AdminJobApproval

### UC-19: Manage Job Posts

| Field | Description |
|---|---|
| Use Case ID | UC-19 |
| Use Case Name | Manage Job Posts |
| Description | Students, Tutors, and Admins manage job posts and applications. |
| Primary Actor | Student/Tutor/Admin |
| Supporting Actors | System |
| Preconditions | User is authenticated. |
| Trigger | User accesses job post management interface. |

#### Main Flow

1. Student views and updates their job posts.
2. Tutor reviews job applications and student responses.
3. Admin reviews job posts for approval or rejection.
4. System updates statuses and notifies impacted parties. |

#### Alternative Flow

* 1a. If a job post is rejected, student may edit and resubmit.
* 2a. If a tutor application is approved, the student receives confirmation. |

#### Exception Flow

* 4a. If management actions fail, display an error and allow retry. |

#### Postconditions

* Job post lifecycle is updated and recorded. |

#### Business Rules

* Admin approval is required for public job posts.
* Duplicate tutor applications are prohibited. |

#### Related Screens

* MyJobPosts
* JobPostDetail
* AdminJobApproval
* JobBoard

### UC-20: Realtime Chat

| Field | Description |
|---|---|
| Use Case ID | UC-20 |
| Use Case Name | Realtime Chat |
| Description | Student and Tutor exchange messages in real time. |
| Primary Actor | Student/Tutor |
| Supporting Actors | System |
| Preconditions | Both parties are authenticated and connected. |
| Trigger | User sends a chat message. |

#### Main Flow

1. User opens the Chat screen.
2. User sends a message.
3. System delivers the message to the recipient over WebSocket.
4. Recipient receives the message and may reply.
5. System records chat history. |

#### Alternative Flow

* 3a. If the recipient is offline, the message is queued and delivered when available. |

#### Exception Flow

* 3b. If message delivery fails, notify the sender and allow retry. |

#### Postconditions

* Message exchange is recorded and delivered. |

#### Business Rules

* Realtime chat requires secure WebSocket transport. |

#### Related Screens

* Chat
* Notification

### UC-21: Receive Notifications

| Field | Description |
|---|---|
| Use Case ID | UC-21 |
| Use Case Name | Receive Notifications |
| Description | User receives booking, chat, verification, and status notifications. |
| Primary Actor | User |
| Supporting Actors | System |
| Preconditions | User is authenticated. |
| Trigger | System event occurs requiring notification. |

#### Main Flow

1. System generates a notification for a relevant event.
2. Notification is delivered to the user notification center.
3. User views or marks the notification as read. |

#### Alternative Flow

* 2a. If the user is offline, the notification appears on next login. |

#### Exception Flow

* 2b. If notification delivery fails, system logs the error. |

#### Postconditions

* User is informed of relevant system events. |

#### Business Rules

* Notifications must be linked to booking or message context. |

#### Related Screens

* Notification
* TutorNotificationCenter

### UC-22: Google Calendar Synchronization

| Field | Description |
|---|---|
| Use Case ID | UC-22 |
| Use Case Name | Google Calendar Synchronization |
| Description | Tutor synchronizes confirmed bookings with Google Calendar. |
| Primary Actor | Tutor |
| Supporting Actors | Google Calendar API, System |
| Preconditions | Tutor has authorized Google Calendar access. |
| Trigger | Tutor enables calendar sync or confirms a booking. |

#### Main Flow

1. Tutor connects their Google Calendar account.
2. Tutor enables synchronization in the GoogleCalendarSync interface.
3. System syncs confirmed sessions to Google Calendar.
4. System confirms synchronization and logs the event. |

#### Alternative Flow

* 3a. If synchronization fails, system logs the failure and retries later. |

#### Exception Flow

* 3b. If API authorization expires, prompt the tutor to reauthorize. |

#### Postconditions

* Confirmed sessions are reflected in Google Calendar. |

#### Business Rules

* Calendar sync must not block booking confirmation. |

#### Related Screens

* GoogleCalendarSync
* TutorScheduleCalendar

### UC-23: Admin Approve Tutor Verification

| Field | Description |
|---|---|
| Use Case ID | UC-23 |
| Use Case Name | Admin Approve Tutor Verification |
| Description | Admin reviews and approves or rejects tutor verification documents. |
| Primary Actor | Admin |
| Supporting Actors | System |
| Preconditions | Tutor has submitted verification documents. |
| Trigger | Admin accesses tutor verification dashboard. |

#### Main Flow

1. Admin opens the AdminVerifyDashboard.
2. Admin reviews submitted documents and tutor profile details.
3. Admin approves or rejects the verification request.
4. System updates the tutor’s verification status and notifies the tutor. |

#### Alternative Flow

* 3a. If additional documents are needed, Admin requests more information. |

#### Exception Flow

* 3b. If approval actions fail, display an error and allow retry. |

#### Postconditions

* Tutor verification status is updated. |

#### Business Rules

* Only verified tutors may access certain job application workflows. |

#### Related Screens

* AdminVerifyDashboard
* TutorVerification

### UC-24: Admin Manage Users and Categories

| Field | Description |
|---|---|
| Use Case ID | UC-24 |
| Use Case Name | Admin Manage Users and Categories |
| Description | Admin manages accounts, categories, and moderation tasks. |
| Primary Actor | Admin |
| Supporting Actors | System |
| Preconditions | Admin is authenticated. |
| Trigger | Admin accesses management interfaces. |

#### Main Flow

1. Admin opens UserManagement or CourseCategory screen.
2. Admin views lists of users, categories, and pending items.
3. Admin updates user statuses, edits categories, and performs moderation.
4. System saves changes and logs admin actions. |

#### Alternative Flow

* 3a. If a user is suspended, the system removes them from active search results. |

#### Exception Flow

* 3b. If management updates fail, display an error and allow retry. |

#### Postconditions

* Administrative changes are recorded and enforced. |

#### Business Rules

* Admin actions must be auditable. |

#### Related Screens

* UserManagement
* CourseCategory
* BookingManagement
* AdminJobApproval

## 4. Assumptions and Constraints

* Use cases are based only on the provided TutorFinder specification.
* No actors or features beyond the listed system actors and screens are introduced.
* All actions rely on existing screens defined in the master specification.
