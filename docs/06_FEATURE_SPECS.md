# TutorFinder Feature Specification Document

This document describes the major TutorFinder features, including business logic, validation rules, UI behavior, edge cases, error handling, related database tables, and related APIs.

## 1. Authentication

### Feature Name
Authentication

### Description
Secure account creation, login, password recovery, and session management for TutorFinder users.

### Actors
* Guest
* User
* Admin

### Business Logic
* Guests can register with email and password.
* Registration requires OTP verification before the account becomes active.
* Registered users can log in using email and password.
* Authenticated users can change passwords and manage their profile.
* Sessions expire after 30 minutes of inactivity.
* Login attempts are monitored to prevent brute force access.

### Validation Rules
* Email must be unique and adhere to valid email format.
* Passwords must satisfy complexity rules (minimum length, letter case, digits).
* OTP codes must be single-use and time-limited.
* Password reset flows require OTP verification.

### UI Behavior
* Registration screen collects name, email, password, and confirmation.
* OTP verification screen displays after registration or password reset initiation.
* Login screen accepts email and password and provides error feedback.
* Profile screen allows authenticated users to update contact details and password.
* Clear success and failure messages are shown for registration, login, and password changes.

### Edge Cases
* User registers with an email already in use.
* OTP expires before the user submits it.
* User attempts to log in with incorrect credentials multiple times.
* Password reset request is made for an unregistered email.

### Error Handling
* Display duplicate email error on registration.
* Display invalid credentials error on login failure.
* Display OTP invalid/expired messages and allow resend.
* Display password policy violations during password creation or change.

### Related Database Tables
* Users
* OTPVerifications

### Related APIs
* POST /api/auth/register
* POST /api/auth/login
* POST /api/auth/forgot-password
* POST /api/auth/verify-otp
* POST /api/auth/change-password
* GET /api/users/profile
* PUT /api/users/profile

## 2. Tutor Searching

### Feature Name
Tutor Searching

### Description
Search and filter tutor listings to help students discover tutors that match their learning needs.

### Actors
* Guest
* Student
* Tutor

### Business Logic
* Users can search tutors by name, subject, price, location, and availability.
* Advanced filters include verification status, rating, teaching method, and schedule availability.
* Search results display tutor profile summaries, ratings, and verification badges.
* Users can view tutor details including course offerings and reviews.

### Validation Rules
* Search keywords may be empty to show all tutors.
* Filter inputs must be validated against supported values.
* Availability filters must correspond to valid date/time ranges.

### UI Behavior
* Search page provides keyword and filter controls.
* Results are updated based on active filters.
* Each tutor card includes brief profile information and actions to view details or favorite.
* Tutor profile page displays full tutor information, reviews, and booking actions.

### Edge Cases
* No tutors match the selected filters.
* Tutor profiles are unavailable due to suspension or incomplete verification.
* Search filter values become invalid after a page refresh or backend update.

### Error Handling
* Display an empty state with suggestions when there are no matching tutors.
* Show validation errors for unsupported filter values.
* Gracefully recover from backend search failures with retry options.

### Related Database Tables
* Users
* TutorProfiles
* Reviews
* Courses

### Related APIs
* GET /api/tutors
* GET /api/tutors/{tutorId}
* GET /api/tutors/{tutorId}/reviews
* GET /api/courses

## 3. Booking

### Feature Name
Booking

### Description
Lesson request and schedule management for Students and Tutors, including conflict prevention and status tracking.

### Actors
* Student
* Tutor
* Admin

### Business Logic
* Students can request bookings for available tutor time slots.
* The system validates schedule conflicts for both Students and Tutors.
* Tutors can accept, reject, or propose rescheduling of booking requests.
* Bookings flow through statuses: Pending, Accepted, Rejected, Completed, Cancelled.
* Tutors and Students can manage calendars and booking details.
* Admins can manually adjust or cancel bookings.

### Validation Rules
* Booking times must be in the future.
* Booking requests must not overlap existing accepted or pending sessions.
* Blocked or unavailable slots may not be booked.
* Rescheduled bookings must also pass conflict validation.

### UI Behavior
* Booking screen displays available time slots and selected session details.
* Booking request flow indicates required payment if applicable.
* Schedule screens display bookings in a calendar or list view.
* Tutors receive booking notifications and have actions to respond.
* Booking detail pages show status, participants, schedule, and notes.

### Edge Cases
* A booking request conflicts with a newly accepted session during submission.
* Tutor proposes a reschedule that is no longer available.
* Student cancels after payment initiation but before completion.
* Admin changes a booking after tutor or student action.

### Error Handling
* Show conflict and availability errors when booking selection fails.
* Provide feedback when scheduling changes cannot be applied.
* Display messages when a booking is cancelled or rejected.
* Handle backend service failures with retry or alternative instructions.

### Related Database Tables
* Bookings
* Users
* Courses
* Notifications
* Payments

### Related APIs
* POST /api/bookings
* GET /api/bookings/{bookingId}
* PUT /api/bookings/{bookingId}/status
* GET /api/users/{userId}/bookings
* DELETE /api/bookings/{bookingId}

## 4. Payment

### Feature Name
Payment

### Description
VNPay-based payment processing and verification for tutoring bookings.

### Actors
* Student
* Tutor
* System
* Admin

### Business Logic
* The system initiates VNPay payments for bookings requiring online payment.
* Payment requests include booking, amount, and callback details.
* The system verifies VNPay callbacks with checksum validation.
* Bookings are confirmed only after successful payment verification.
* Payment history is recorded for Students and Admin review.

### Validation Rules
* Payment amounts must be non-negative and match booking requirements.
* VNPay callback data must include a valid checksum and transaction reference.
* Failed or incomplete payments must leave the booking in an unpaid or pending state.

### UI Behavior
* Payment screen guides Students through VNPay checkout.
* Users receive status updates for payment success or failure.
* PaymentProcessing screen tracks the callback verification state.
* PaymentHistory screen displays past transactions and statuses.

### Edge Cases
* Payment callback arrives after the student cancels the booking.
* VNPay response is delayed or missing.
* Payment succeeds but callback verify fails due to checksum mismatch.
* Duplicate or replayed VNPay notifications are received.

### Error Handling
* Display payment failure messages and allow retry.
* Show user-friendly guidance for common payment issues.
* Log payment callback failures for investigation.
* Keep booking state consistent during payment errors.

### Related Database Tables
* Payments
* Bookings
* Users
* Notifications

### Related APIs
* POST /api/payments/create
* POST /api/payments/vnpay-callback
* GET /api/payments/{paymentId}
* GET /api/users/{userId}/payments

## 5. Chat

### Feature Name
Chat

### Description
Realtime messaging between Students and Tutors using WebSocket or equivalent transport.

### Actors
* Student
* Tutor

### Business Logic
* Authenticated Students and Tutors can send and receive real-time messages.
* Messages are delivered instantly when both users are online.
* Offline messages are queued or persisted for later retrieval.
* Chat sessions are associated with the user relationship and may be related to a booking.

### Validation Rules
* Messages must contain valid sender and recipient identifiers.
* Messages should be limited to acceptable payload size.
* Only authenticated users may participate in chat.

### UI Behavior
* Chat screen opens conversation threads between Student and Tutor.
* Messages appear in chronological order with delivery status.
* New message notifications are surfaced in the notification center.
* The interface supports typing indicators and message timestamps where possible.

### Edge Cases
* User loses connectivity during a chat session.
* Recipient is offline when a message is sent.
* Message delivery fails due to socket disconnect.

### Error Handling
* Show connection errors and retry options.
* Notify users when messages cannot be delivered immediately.
* Persist unsent messages locally until the connection resumes.

### Related Database Tables
* Users
* Notifications
* Bookings (optional if messages are booking-related)

### Related APIs
* WS /ws/chat
* GET /api/chat/conversations
* GET /api/chat/conversations/{conversationId}
* POST /api/chat/messages

## 6. Notifications

### Feature Name
Notifications

### Description
In-app notification system for booking updates, messages, verification status, and administrative actions.

### Actors
* User
* Student
* Tutor
* Admin

### Business Logic
* The system generates notifications for booking status changes, payment results, chat events, and verification status updates.
* Notifications are stored for each recipient and can be marked as read.
* The notification center displays unread and historical notifications.

### Validation Rules
* Notification content must not exceed defined maximum length.
* Each notification must reference a valid user recipient.
* Optional related booking or payment references must exist and be valid.

### UI Behavior
* Notification screen lists recent notifications with read/unread state.
* Users may open notifications to view related details.
* New notifications are surfaced promptly on relevant screens.

### Edge Cases
* User has no notifications.
* Notification relates to a booking that was later cancelled.
* User account suspension occurs while notifications are pending.

### Error Handling
* Display a friendly empty state when there are no notifications.
* Handle notification retrieval failures with retry.
* Ensure invalid related references do not crash the notification view.

### Related Database Tables
* Notifications
* Users
* Bookings
* Payments

### Related APIs
* GET /api/notifications
* PUT /api/notifications/{notificationId}/read
* POST /api/notifications

## 7. Reviews

### Feature Name
Reviews

### Description
Feedback and rating submission for Tutors after completed lessons.

### Actors
* Student
* Tutor

### Business Logic
* Students may submit reviews only after a lesson is completed.
* The system prevents duplicate reviews for the same booking.
* Tutor profiles display review comments and aggregate ratings.
* Reviews are associated with a completed booking and relevant users.

### Validation Rules
* Rating must be within the permitted range, typically 1 to 5.
* Review submissions must be tied to a completed lesson and valid booking.
* Duplicate reviews on the same booking are disallowed.

### UI Behavior
* Review form appears after lesson completion.
* Tutors see review counts and average rating on their profiles.
* Students receive confirmation after a review is submitted.

### Edge Cases
* Student tries to review an incomplete or cancelled booking.
* Student attempts to submit a second review for the same session.
* The related booking record is deleted or altered unexpectedly.

### Error Handling
* Prevent invalid review submissions with descriptive errors.
* Inform students if review eligibility conditions are not met.
* Handle persistence errors and allow retry.

### Related Database Tables
* Reviews
* Users
* Bookings
* TutorProfiles

### Related APIs
* POST /api/reviews
* GET /api/tutors/{tutorId}/reviews
* GET /api/bookings/{bookingId}/review-eligibility

## 8. Course Management

### Feature Name
Course Management

### Description
Creation and management of course offerings and associated learning materials by Tutors.

### Actors
* Tutor
* Student

### Business Logic
* Tutors can create, update, and publish course offerings.
* Tutors can upload learning materials to their courses or classes.
* Materials are securely stored and accessible only to authorized students.
* Courses may include pricing, description, and status metadata.

### Validation Rules
* Course title and price are required.
* Price must be a positive numeric value.
* Materials must be valid file types and under 20MB.
* Access is restricted to enrolled or authorized users.

### UI Behavior
* Course management screen lists tutor-created courses and actions.
* Course detail screens show materials, pricing, and enrollment status.
* Upload interfaces show progress and validation for file size/type.

### Edge Cases
* Material upload fails due to file size or network interruption.
* Tutor edits a course while students are enrolled.
* A student attempts to access material without authorization.

### Error Handling
* Display upload validation errors clearly.
* Provide retry options for failed uploads.
* Prevent unauthorized material downloads and show access denied messaging.

### Related Database Tables
* Courses
* Materials
* Users
* Bookings

### Related APIs
* POST /api/courses
* PUT /api/courses/{courseId}
* GET /api/courses/{courseId}
* POST /api/materials
* GET /api/courses/{courseId}/materials

## 9. Tutor Verification

### Feature Name
Tutor Verification

### Description
Verification workflow for Tutors to submit credentials and for Admins to approve tutor eligibility.

### Actors
* Tutor
* Admin

### Business Logic
* Tutors upload degree certificates, verification documents, and introduction videos.
* The system stores submissions securely and marks them pending review.
* Admins review uploads and approve or reject verification status.
* Verified tutors may access additional job application workflows.

### Validation Rules
* Verification submission must include required document categories.
* Uploaded files must be valid and within size limits.
* Admin approval decisions must update tutor verification status.

### UI Behavior
* Tutor verification screen allows document upload and status tracking.
* Admin verification dashboard displays pending requests and document previews.
* Verification status is visible on tutor profiles.

### Edge Cases
* Tutor uploads incomplete verification materials.
* Admin rejects verification and requests resubmission.
* Verification documents expire or become invalid.

### Error Handling
* Show validation messages for missing or invalid documents.
* Provide clear status updates for approved, rejected, or pending verification.
* Handle file upload failures gracefully with retry.

### Related Database Tables
* TutorProfiles
* Users
* Notifications

### Related APIs
* POST /api/tutors/{tutorId}/verification
* GET /api/admin/verification-requests
* PUT /api/admin/verification-requests/{requestId}

## 10. Job Posting

### Feature Name
Job Posting

### Description
Student job posts and tutor recruitment workflows for matching tutors with student needs.

### Actors
* Student
* Tutor
* Admin

### Business Logic
* Students can create job posts specifying subject, grade level, learning method, and location.
* Tutors can apply to job posts once per post.
* Admins approve job posts before they become publicly visible.
* Tutors can create recruitment posts for available classes.

### Validation Rules
* Job posts must include required fields and valid status values.
* Tutor applications must be unique per job post.
* Job post approval status must be enforced before public display.

### UI Behavior
* Create job post screen guides Students through required fields.
* Job board lists approved posts and application status.
* Application actions provide feedback on duplicates or success.
* Admin job approval screen lists pending posts and moderation actions.

### Edge Cases
* Tutor applies to a job post that is later rejected or closed.
* Student edits a job post after receiving applications.
* Duplicate tutor applications are attempted.

### Error Handling
* Display validation errors for incomplete job posts.
* Prevent duplicate applications with a clear error message.
* Show admin approval outcomes and any required changes.

### Related Database Tables
* JobPosts
* JobApplications
* Users
* Notifications

### Related APIs
* POST /api/job-posts
* GET /api/job-posts
* GET /api/job-posts/{jobPostId}
* POST /api/job-posts/{jobPostId}/applications
* GET /api/admin/job-posts
* PUT /api/admin/job-posts/{jobPostId}/status

---

This feature specification is aligned with the TutorFinder master specification and avoids introducing unrelated modules or functionality outside the provided requirements.