# TutorFinder Software Requirements Specification

## 1. Functional Requirements

### 1.1 Authentication and Account Management

| ID | Requirement | Description |
|---|---|---|
| FR-1 | User Registration | The system shall allow Guests to register an account with email, full name, password, and request OTP verification. |
| FR-2 | Login | The system shall allow registered Users to log in with email and password. |
| FR-3 | Password Reset | The system shall allow Users to reset forgotten passwords using OTP verification. |
| FR-4 | Change Password | The system shall allow authenticated Users to change their password. |
| FR-5 | Profile Management | The system shall allow Users to update profile details including avatar, contact information, and tutor-specific information. |
| FR-6 | Session Timeout | The system shall expire inactive sessions after 30 minutes of inactivity. |

### 1.2 Tutor Search and Discovery

| ID | Requirement | Description |
|---|---|---|
| FR-7 | Tutor Search | The system shall allow Students and Guests to search for tutors by name, subject, price, and availability. |
| FR-8 | Advanced Filtering | The system shall allow Users to filter tutor search results by verification status, rating, teaching method, and schedule availability. |
| FR-9 | Profile Viewing | The system shall allow Users to view tutor profiles, courses, and reviews. |
| FR-10 | Favorite Tutors | The system shall allow Students to save tutors as favorites for later review. |

### 1.3 Booking and Scheduling

| ID | Requirement | Description |
|---|---|---|
| FR-11 | Booking Requests | The system shall allow Students to create booking requests for available tutor time slots. |
| FR-12 | Booking Status | The system shall manage booking lifecycle states: Pending, Accepted, Rejected, Completed, Cancelled. |
| FR-13 | Conflict Validation | The system shall validate schedule conflicts for Students and Tutors and prevent overlapping bookings. |
| FR-14 | Manage Schedules | The system shall allow Students and Tutors to view, cancel, and reschedule lessons. |
| FR-15 | Auto-Reject Duplicates | The system shall automatically reject duplicate or conflicting schedule requests. |
| FR-16 | Google Calendar Sync | The system shall synchronize confirmed Tutor sessions with Google Calendar when enabled. |

### 1.4 Payment and Transaction

| ID | Requirement | Description |
|---|---|---|
| FR-17 | VNPay Integration | The system shall integrate VNPay for processing online payments. |
| FR-18 | Payment Verification | The system shall verify VNPay payment results using checksum validation. |
| FR-19 | Booking Confirmation | The system shall confirm bookings only after successful payment verification. |
| FR-20 | Payment History | The system shall maintain payment history records for Students and Admin review. |
| FR-21 | Failed Payment Handling | The system shall handle failed payment attempts and notify affected users. |

### 1.5 Reviews and Ratings

| ID | Requirement | Description |
|---|---|---|
| FR-22 | Review Submission | The system shall allow Students to submit reviews and ratings for Tutors after completed lessons. |
| FR-23 | Duplicate Review Prevention | The system shall prevent duplicate reviews for the same completed lesson. |
| FR-24 | Review Display | The system shall display tutor reviews and aggregate ratings on tutor profiles. |

### 1.6 Course, Material, and Class Management

| ID | Requirement | Description |
|---|---|---|
| FR-25 | Course Management | The system shall allow Tutors to create and manage course offerings. |
| FR-26 | Material Upload | The system shall allow Tutors to upload learning materials for classes and courses. |
| FR-27 | Material Access | The system shall permit only authorized Students and class members to download learning materials. |
| FR-28 | Class Management | The system shall allow Tutors to manage classes, attendance, and lesson completion status. |

### 1.7 Tutor Verification and Job Posting

| ID | Requirement | Description |
|---|---|---|
| FR-29 | Verification Upload | The system shall allow Tutors to upload verification documents including degree, certificates, and introduction video. |
| FR-30 | Verification Approval | The system shall allow Admins to review and approve or reject Tutor verification submissions. |
| FR-31 | Job Posting | The system shall allow Students to create tutor finding posts. |
| FR-32 | Tutor Applications | The system shall allow Tutors to apply for tutor job posts. |
| FR-33 | Tutor Recruitment | The system shall allow Tutors to create recruitment posts for classes and manage student registrations. |
| FR-34 | Job Post Approval | The system shall require Admin approval before job posts are publicly displayed. |

### 1.8 Notification and Communication

| ID | Requirement | Description |
|---|---|---|
| FR-35 | Real-time Chat | The system shall provide realtime chat between Students and Tutors using WebSocket. |
| FR-36 | Notification Center | The system shall provide a notification center for booking status updates, messages, and system alerts. |
| FR-37 | Notification Delivery | The system shall send notifications when booking status changes, payments complete, or messages arrive. |

### 1.9 Administration

| ID | Requirement | Description |
|---|---|---|
| FR-38 | User Management | The system shall allow Admins to manage users, including activation, suspension, and status updates. |
| FR-39 | Category Management | The system shall allow Admins to manage course and tutor categories. |
| FR-40 | Booking Management | The system shall allow Admins to manually cancel or adjust bookings. |
| FR-41 | Job Moderation | The system shall allow Admins to review and approve job posts before publication. |

## 2. Non-Functional Requirements

### 2.1 Security Requirements

| ID | Requirement | Description |
|---|---|---|
| NFR-1 | Password Encryption | The system shall store passwords using BCrypt hashing and salt. |
| NFR-2 | JWT Authentication | The system shall use JWT for authentication and authorization across APIs. |
| NFR-3 | Secure Transport | The system shall require HTTPS/TLS for all user-facing pages and payment flows. |
| NFR-4 | Access Control | The system shall enforce role-based access control for Students, Tutors, and Admins. |
| NFR-5 | File Security | The system shall secure uploaded files and downloads through expiring or signed URLs. |
| NFR-6 | Input Sanitization | The system shall sanitize user inputs to prevent XSS, SQL injection, and CSRF. |

### 2.2 Performance Requirements

| ID | Requirement | Description |
|---|---|---|
| NFR-7 | Search Response | The system shall return tutor search results within 2 seconds under normal load. |
| NFR-8 | Concurrent Users | The system shall support at least 500 concurrent active users. |
| NFR-9 | Chat Latency | The system shall deliver realtime chat messages within 2 seconds under normal operating conditions. |
| NFR-10 | Calendar Sync | The system shall complete a single Google Calendar sync operation within 5 seconds. |

### 2.3 Availability Requirements

| ID | Requirement | Description |
|---|---|---|
| NFR-11 | Uptime | The system shall maintain 99.5% availability for core booking and payment services. |
| NFR-12 | Retry Logic | The system shall retry transient VNPay callback verifications at least twice. |
| NFR-13 | Data Consistency | The system shall preserve booking, payment, and schedule data consistency across failures. |
| NFR-14 | Audit Trails | The system shall retain audit logs for booking changes, payment events, and admin actions. |

### 2.4 Usability Requirements

| ID | Requirement | Description |
|---|---|---|
| NFR-15 | Responsive UI | The system shall provide a responsive interface usable on desktop and tablet devices. |
| NFR-16 | Workflow Simplicity | Common workflows shall require no more than five steps for booking, payment, and messaging. |
| NFR-17 | User Feedback | The system shall present clear, actionable error messages and success confirmations. |
| NFR-18 | Multilingual Support | The system shall support Vietnamese and English in user-facing content where appropriate. |

### 2.5 Maintainability and Extensibility

| ID | Requirement | Description |
|---|---|---|
| NFR-19 | Modular Design | The system shall be designed modularly to allow future payment and calendar integrations. |
| NFR-20 | Monitoring | The system shall expose monitoring metrics for core subsystems like authentication, booking, and payments. |
| NFR-21 | Code Separation | The system shall separate concerns for authentication, booking, payments, notifications, and content management. |

## 3. Validation Rules

| ID | Validation Rule | Description |
|---|---|---|
| VR-1 | Email Format | Email addresses must use a valid format and be unique across the system. |
| VR-2 | Password Strength | Passwords must be at least 8 characters and include uppercase, lowercase, and numeric characters. |
| VR-3 | OTP Expiry | OTP codes must expire after a configured time window and be single-use. |
| VR-4 | Booking Date | Booking time slots must be in the future. |
| VR-5 | Schedule Conflict | Booking requests must not overlap existing confirmed or pending sessions for Student or Tutor. |
| VR-6 | Verification Documents | Tutor verification uploads must include required documents and acceptable file types. |
| VR-7 | Material Size | Uploaded materials must not exceed 20MB per file. |
| VR-8 | Payment Checksum | VNPay callbacks must validate checksums and transaction status before state changes. |
| VR-9 | Review Eligibility | Reviews must be associated with a completed lesson or booking. |
| VR-10 | Unique Application | A Tutor may submit only one application per job post. |
| VR-11 | Positive Price | Course and lesson pricing must be greater than zero. |
| VR-12 | Notification Length | Notification content must remain within defined maximum length limits. |

## 4. Business Constraints

| ID | Constraint | Description |
|---|---|---|
| BC-1 | Payment Gateway | VNPay shall be the primary online payment provider. |
| BC-2 | Verification Approval | Tutor verification requires Admin approval before full privileges are granted. |
| BC-3 | Job Approval | Job postings require Admin approval before public display. |
| BC-4 | Schedule Policy | Duplicate and conflicting schedules are not permitted. |
| BC-5 | Registration Policy | Users must accept terms and privacy policy during registration. |
| BC-6 | Document Retention | Tutor profile documents and verification uploads must be retained for audit purposes. |

## 5. Role Permissions

| Role | Permissions |
|---|---|
| Guest | Search tutors, view course lists, view tutor profiles, view About Us/Contact pages, register. |
| User | Manage profile, change password, view own data. |
| Student | Search tutors, save favorites, book schedules, manage bookings, pay online, view payment history, submit reviews, view learning history, create and manage job posts, view/download learning materials. |
| Tutor | Update tutor profile, manage teaching schedules, manage booking requests, realtime chat, manage courses, upload learning materials, manage classes, upload verification documents, apply for tutoring jobs, create recruitment posts, manage students, access tutor dashboard, receive notifications. |
| Admin | Manage users, manage categories, approve tutor verification, approve job posts, cancel bookings manually, moderate content, oversee system dashboards. |

## 6. Input Validation Rules

| ID | Field | Rule |
|---|---|---|
| IVR-1 | Email | Must be valid format and unique. |
| IVR-2 | Password | Must meet minimum length, complexity, and confirmation match. |
| IVR-3 | Name | Must not be empty and should be within acceptable character limits. |
| IVR-4 | Price | Must be a numeric value greater than zero. |
| IVR-5 | Booking Slot | Must reference a future date/time and conform to Tutor availability. |
| IVR-6 | File Upload | Must be of an accepted file type and size ≤ 20MB. |
| IVR-7 | Review Text | Must be present when required and within length constraints. |
| IVR-8 | Job Post Fields | Required job post fields must be completed before submission. |

## 7. Booking Rules

| ID | Rule | Description |
|---|---|---|
| BR-1 | Multiple Bookings | A Student may book multiple Tutors. |
| BR-2 | Tutor Response | A Tutor may Accept, Reject, or Reschedule booking requests. |
| BR-3 | Booking Lifecycle | Booking statuses shall include Pending, Accepted, Rejected, Completed, and Cancelled. |
| BR-4 | Conflict Prevention | The system shall reject bookings that conflict with existing schedules. |
| BR-5 | Blocked Schedules | Blocked or unavailable time slots shall not be bookable. |
| BR-6 | Auto Rejection | Duplicated booking requests for the same slot shall be auto-rejected. |

## 8. Payment Rules

| ID | Rule | Description |
|---|---|---|
| PR-1 | VNPay Usage | VNPay shall be used for online payment processing. |
| PR-2 | Checksum Validation | All VNPay payment notifications must be checksum-validated. |
| PR-3 | Payment Confirmation | A booking shall only be confirmed once the payment is successfully verified. |
| PR-4 | Failed Payments | Failed or incomplete payments shall be recorded and the booking left as unpaid or pending. |
| PR-5 | Payment History | Students shall be able to view a transactional history of payments. |

## 9. Review Rules

| ID | Rule | Description |
|---|---|---|
| RR-1 | Completed Lesson Only | Reviews may be submitted only after the associated lesson has been completed. |
| RR-2 | No Duplicate Reviews | The system shall prevent duplicate reviews for the same lesson or booking. |
| RR-3 | Review Attribution | Reviews must be attributed to the correct Student, Tutor, and completed booking. |
| RR-4 | Display Reviews | Tutor profiles shall display reviews and aggregated star ratings. |

## 10. Security Requirements

Security requirements are described in section 2.1 and include password encryption, JWT authentication, HTTPS enforcement, role-based access control, file security, and input sanitization. Specific rules are:

* Passwords shall be hashed using BCrypt.
* Tokens shall expire after configurable inactivity.
* Sensitive data shall be transmitted only over HTTPS/TLS.
* User input shall be validated and sanitized before processing.
* File access shall be restricted to authorized users.

## 11. Performance Requirements

Performance requirements are described in section 2.2 and include response time goals for search, chat latency, concurrency, and calendar synchronization. Specific targets are:

* Search results shall return within 2 seconds under normal load.
* Chat messages shall deliver within 2 seconds in normal conditions.
* The system shall support at least 500 concurrent active users.
* Calendar sync operations shall complete within 5 seconds per event.

## 12. Availability Requirements

Availability requirements are described in section 2.3 and include uptime, retry behavior, data consistency, and audit logging. Specific objectives are:

* Maintain 99.5% availability for core booking and payment services.
* Retry transient VNPay callbacks at least twice before alerting support.
* Preserve consistent booking and payment state across failures.
* Retain audit logs for administrative, booking, and payment events. |
