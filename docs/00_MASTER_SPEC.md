# TutorFinder System

## Project Overview

TutorFinder is an online tutor booking and learning management platform connecting Students, Parents, Tutors, and Admins.

The system supports:

* tutor searching
* booking & scheduling
* realtime chat
* VNPay payment
* tutor verification
* job posting
* learning progress tracking
* course & material management
* notification system

---

# Actors

## Guest

* Login
* Register account
* Search tutors
* View tutor profile
* View course list
* View course detail
* View About Us page
* View Contact page

## User (abstract)

* Manage profile
* Change password
* Forgot password

## Student

* Search tutors
* Save favorite tutors
* View tutor reviews
* Book schedules
* Manage schedules
* Pay online
* View payment history
* Send tutor reviews
* View learning history
* Register tutor classes
* Create tutor job posts
* Manage own job posts
* Select tutor applications
* View/down learning materials
* View tutor applications


## Tutor

* Update tutor profile
* Manage teaching schedules
* Manage booking requests
* Manage courses
* Upload learning materials
* Manage classes
* Upload verification documents
* Apply for tutoring jobs
* Create class recruitment posts
* Manage students
* Access tutor dashboard
* Receive notifications
* Create booking proposals

## Admin

* Manage users
* Manage categories
* Approve tutor verification
* Approve job posts
* Cancel bookings manually

## System

* Send notifications
* Process VNPay payments
* Verify payment result
* Auto reject schedule conflicts
* Sync Google Calendar

---

# Main Features

## Authentication

* Login
* Register account
* Forgot password
* OTP verification
* Profile management
* Change password
* Session management

## Tutor Searching

* Search tutors
* Advanced filtering
* View tutor profile
* View tutor reviews
* Save favorite tutors

## Booking & Scheduling System

* Create booking requests
* Respond booking requests
* Manage learning schedules
* Manage tutor schedules
* Advanced calendar management
* Conflict detection
* Google Calendar synchronization
* Booking lifecycle management

## Notification System

* Booking status notifications
* Tutor notification center

## Chat & Communication

* Realtime WebSocket chat

## Payment Module

* VNPay payment
* Payment verification
* Failed payment handling
* Payment history

## Review Module

* Send tutor reviews
* Prevent duplicate reviews

## Course & Materials

* Course management
* Upload materials
* Download materials

## Learning & Progress

* Learning history tracking

## Class Management

* Manage classes
* Attendance & lesson completion

## Tutor Verification

* Upload verification documents
* Approve tutor verification

## Dashboards

* Tutor dashboard widgets

## Student Management

* View student list


## Tutor Job Marketplace
* Create tutor finding posts
* Manage tutor finding posts
* Browse tutoring jobs
* Apply tutoring jobs
* View tutor applications
* Select tutors
* Prevent duplicate applications
* Job approval workflow


## Class & Enrollment System

* Create class recruitment posts
* Browse class posts
* Create teaching slots
* Manage enrollments
* Manage classes
* Attendance & lesson completion

## Portal & Content

* About Us page
* Contact page
* Course list
* Course detail


---

# Screens

* Login
* Register
* ForgotPassword
* Profile
* TutorProfile
* ChangePassword
* OTPVerification
* TutorList
* FavoriteTutor
* TutorReview
* Booking
* Schedule
* TutorSchedule
* TutorScheduleCalendar
* GoogleCalendarSync
* Notification
* Chat
* Payment
* PaymentProcessing
* PaymentHistory
* CourseManagement
* StudentHistory
* ClassManagement
* TutorVerification
* AdminVerifyDashboard
* TutorDashboard
* RequestList
* RequestDetail
* TutorProfileEdit
* TutorNotificationCenter
* StudentList
* CreateJobPost
* MyJobPosts
* JobPostDetail
* AdminJobApproval
* JobBoard
* JobDetail
* CreateClassPost
* TutorClassManagement
* AboutUs
* CourseList
* CourseDetail
* AdvancedSearch
* ContactPage
* UserManagement
* CourseCategory
* BookingManagement
* AutoReject

---

# Database Ideas

## Users

* user_id
* full_name
* email
* password
* role
* avatar
* status

## Tutor_Profile

* tutor_id
* bio
* experience
* subject
* price_per_hour
* verification_status

## Booking

* booking_id
* student_id
* tutor_id
* schedule_time
* status

## Payment

* payment_id
* booking_id
* amount
* payment_method
* status

## Reviews

* review_id
* student_id
* tutor_id
* rating
* comment

## Courses

* course_id
* tutor_id
* title
* description
* price

## Materials

* material_id
* class_id
* file_url

## Notifications

* notification_id
* user_id
* content
* is_read

## Job_Posts

* job_post_id
* student_id
* subject_code
* grade_level
* learning_method
* location
* status

## Job_Applications

* application_id
* tutor_id
* job_post_id
* status

## Tutor_Job_Posts

* tutor_job_post_id
* tutor_id
* subject
* tuition_fee
* status

---
# Software Requirements Specification (SRS)

## 1. Introduction

### 1.1 Purpose

This document defines the functional and non-functional requirements for TutorFinder, an online tutor booking and learning management platform. It serves as the authoritative source for development, testing, and stakeholder alignment.

### 1.2 Scope

TutorFinder supports tutor search and discovery, scheduling, online payment, real-time communication, course and material management, verification workflows, job postings, and administrative oversight.

### 1.3 Definitions, Acronyms, and Abbreviations

* Guest: An unauthenticated visitor.
* User: A registered account holder with access to profile and personalized features.
* Student: A User who learns or hires tutors.
* Parent: A User acting on behalf of a Student.
* Tutor: A User who offers teaching services.
* Admin: A User with platform management privileges.
* VNPay: Payment gateway used for online transactions.
* JWT: JSON Web Token used for authentication.
* OTP: One-Time Password used for verification.

## 2. Overall Description

### 2.1 Product Perspective

TutorFinder is a web-based application with cloud-hosted backend services and third-party integrations such as VNPay and Google Calendar. It is designed as a multi-tenant platform supporting multiple user roles.

### 2.2 User Classes and Characteristics

* Guest: Can browse tutor profiles and public content without login.
* User: Can manage account settings and view personal data.
* Student: Can search tutors, book lessons, pay online, review tutors, and post job requests.
* Tutor: Can manage profile, schedules, courses, materials, chat with students, and apply for jobs.
* Admin: Can manage users, approve verifications, moderate content, and oversee bookings.

### 2.3 Operating Environment

* Latest major web browsers.
* Secure HTTPS web front-end.
* Cloud database and storage services.
* VNPay payment gateway.
* Optional Google Calendar API integration.

### 2.4 Design and Implementation Constraints

* Password hashing must use BCrypt.
* Authentication must use JWT.
* Payment flows must validate VNPay checksums.
* Sensitive file downloads must use secure URLs.
* The system must prevent schedule overlap and duplicate appointments.

### 2.5 Assumptions and Dependencies

* Users have reliable internet access.
* Third-party services such as VNPay and Google Calendar are available.
* Users will provide valid personal and verification information.
* The platform will be hosted in a cloud environment with scalable resources.

## 3. Functional Requirements

### 3.1 Authentication and Authorization

FR-1: The system shall allow Guests to register using email, password, and full name.
FR-2: The system shall require OTP verification for registration and password recovery.
FR-3: The system shall allow registered Users to log in with email and password.
FR-4: The system shall enforce unique email addresses for all accounts.
FR-5: The system shall support password reset via email OTP.
FR-6: The system shall allow Users to change their password when authenticated.
FR-7: The system shall apply role-based access control to restrict features by role.
FR-8: The system shall terminate sessions after 30 minutes of inactivity.

### 3.2 User Profile Management

FR-9: The system shall allow Users to view and edit their profile information.
FR-10: The system shall allow Tutors to maintain a tutor profile including experience, subjects, hourly rate, and verification status.
FR-11: The system shall allow Students to manage favorite tutors and personal preferences.
FR-12: The system shall allow Admins to manage user account status and role assignment.

### 3.3 Tutor Search and Discovery

FR-13: The system shall provide search functionality for tutors by subject, location, language, price, and availability.
FR-14: The system shall provide advanced filters including rating, verification status, teaching method, and schedule availability.
FR-15: The system shall display tutor profile details, reviews, courses, and verification badges.
FR-16: The system shall allow Users to view course listings and individual course details.
FR-17: The system shall allow Students to bookmark or favorite tutors.

### 3.4 Booking and Scheduling

FR-18: The system shall allow Students to request lesson bookings with Tutors.
FR-19: The system shall validate that requested booking times do not conflict with existing accepted or pending sessions for Student and Tutor.
FR-20: The system shall support booking lifecycle states: Pending, Accepted, Rejected, Rescheduled, Completed, and Cancelled.
FR-21: The system shall allow Tutors to accept, reject, or propose rescheduling for booking requests.
FR-22: The system shall allow Students and Tutors to manage schedules through a calendar view.
FR-23: The system shall automatically reject duplicated booking requests for the same time slot.
FR-24: The system shall synchronize confirmed Tutor sessions with Google Calendar when enabled.

### 3.5 Payment

FR-25: The system shall initiate VNPay payment requests for bookings requiring online payment.
FR-26: The system shall verify VNPay payment result callbacks with checksum validation.
FR-27: The system shall update booking status only after successful payment confirmation.
FR-28: The system shall store payment history records for Students and Administrators.
FR-29: The system shall handle failed or cancelled payments and notify affected users.

### 3.6 Reviews and Ratings

FR-30: The system shall allow Students to submit a review for a Tutor after a lesson is completed.
FR-31: The system shall prevent duplicate reviews for the same booking or lesson.
FR-32: The system shall display aggregated tutor ratings and review summaries on tutor profiles.

### 3.7 Course and Material Management

FR-33: The system shall allow Tutors to create and manage courses and learning materials.
FR-34: The system shall allow Tutors to upload course materials and attach them to classes or courses.
FR-35: The system shall enforce a maximum file size of 20MB per uploaded material.
FR-36: The system shall allow only enrolled or authorized users to download learning materials.
FR-37: The system shall maintain version and access metadata for course materials.

### 3.8 Tutor Verification

FR-38: The system shall allow Tutors to upload verification documents including degree certificates and an introduction video.
FR-39: The system shall allow Admins to review and approve or reject Tutor verification.
FR-40: The system shall display verification status on the Tutor’s public profile.
FR-41: The system shall restrict job application capabilities until a Tutor is verified if required.

### 3.9 Communication and Notifications

FR-42: The system shall provide realtime chat between Tutors and Students using WebSocket.
FR-43: The system shall notify users when booking status changes, payments complete, or messages arrive.
FR-44: The system shall provide a notification center for users to view unread messages and alerts.
FR-45: The system shall allow Tutor notifications to be marked as read or unread.

### 3.10 Job Posting and Recruitment

FR-46: The system shall allow Students to create job posts requesting tutor support.
FR-47: The system shall allow Tutors to apply for job posts with a single application per post.
FR-48: The system shall prevent duplicate applications by the same Tutor for the same job post.
FR-49: The system shall allow Students to review Tutor applications and select candidates.
FR-50: The system shall require Admin approval for job posts before display on the public job board.
FR-51: The system shall allow Tutors to create class recruitment posts and manage student registrations.

### 3.11 Administration

FR-52: The system shall allow Admins to manage users, categories, tutor verifications, bookings, and job posts.
FR-53: The system shall allow Admins to manually cancel or adjust bookings.
FR-54: The system shall allow Admins to approve or reject content and tutor submissions.

### 3.12 History and Audit

FR-55: The system shall preserve learning history for Students, including completed sessions and materials accessed.
FR-56: The system shall maintain booking and payment logs for audit purposes.
FR-57: The system shall track Tutor job application history and job post status changes.

## 4. Non-Functional Requirements

### 4.1 Security

NFR-1: Use BCrypt to hash and salt user passwords.
NFR-2: Use JWT for authentication and role-based authorization.
NFR-3: Enforce HTTPS/TLS for all web and payment traffic.
NFR-4: Protect endpoints against XSS, CSRF, and injection attacks.
NFR-5: Secure uploaded files with expiring or signed download URLs.
NFR-6: Expire authentication tokens after a configurable idle timeout.

### 4.2 Performance

NFR-7: Search operations shall return results within 2 seconds under normal load.
NFR-8: The system shall support at least 500 concurrent active user sessions.
NFR-9: Realtime chat messages shall be delivered within 2 seconds.
NFR-10: Calendar synchronization shall complete within 5 seconds for a single event.

### 4.3 Reliability and Availability

NFR-11: Maintain 99.5% availability for core booking and payment services.
NFR-12: Retry transient VNPay callback verification at least twice.
NFR-13: Ensure data consistency between bookings, payments, and schedules.
NFR-14: Retain audit logs for failed transactions and admin actions.

### 4.4 Usability

NFR-15: Provide a responsive interface usable on desktop and tablet screens.
NFR-16: Common tasks such as booking or payment shall require no more than five steps.
NFR-17: Error messages shall be clear and guide user remediation.
NFR-18: Support multilingual content, including Vietnamese and English.

### 4.5 Maintainability and Extensibility

NFR-19: Design the system to allow additional payment providers and calendar integrations.
NFR-20: Structure the codebase into modular services for authentication, booking, payments, and content.
NFR-21: Expose monitoring and logging for key subsystems.

### 4.6 Compliance

NFR-22: Comply with data protection regulations relevant to personal information.
NFR-23: Store payment and booking records for a configurable audit period.
NFR-24: Support data deletion or modification requests aligned with privacy policy.

## 5. Validation Rules

* Emails must be valid and unique across the system.
* Passwords must meet minimum length and complexity requirements.
* OTP codes must expire and be single-use.
* Booking requests must reference a future date and time.
* Bookings must not overlap existing confirmed or pending sessions for either party.
* Tutor verification uploads must include required document categories.
* Uploaded course materials must not exceed 20MB.
* VNPay callbacks must pass checksum and transaction status verification.
* Reviews must be tied to a completed session.
* Job applications must be unique per Tutor/job post pair.
* Course fees must be positive values.
* Notification content must not exceed maximum allowed length.

## 6. Business Constraints

* VNPay is the required online payment gateway.
* Admin approval is required for tutor verification and public job posts.
* Verified Tutor status is required for certain recruitment workflows.
* Booking confirmations depend on successful payment completion.
* Only authenticated Students and Parents can create job posts.
* Duplicate tutoring schedules are prohibited.
* User registration must accept terms and privacy agreements.

## 7. Edge Cases

* Overlapping booking requests shall be rejected and explained to the user.
* Payments confirmed after a cancelled booking shall trigger refund handling.
* Tutor profile updates during pending booking requests shall not invalidate scheduled lessons.
* Google Calendar sync failures shall not block booking confirmation.
* Duplicate OTP submissions shall be declined.
* Interrupted file uploads shall allow resubmit without partial persistence.
* Suspended or unverified Tutors shall not appear in active search results.
* Reviews submitted without a completed lesson shall be blocked.
* Expired or archived job posts shall not accept new applications.
* Cancelled booking notifications shall include the updated status and context.

---

# Technologies Mentioned

* JWT
* BCrypt
* WebSocket
* VNPay
* Google Calendar API
* Cloud Storage
* HTTPS/TLS
* Chart.js
