# TutorFinder Product Scope Document

## In Scope Features

* Tutor discovery and search with filtering by subject, price, availability, and verification status.
* User registration, login, password reset, and profile management.
* Tutor booking and schedule management, including conflict checks and calendar views.
* Online payment integration with VNPay and payment verification.
* Real-time chat between Students and Tutors.
* Tutor profile management, course management, and learning material uploads.
* Tutor verification workflow with admin approval.
* Job posting for Students and tutor recruitment for Tutors.
* Notification system for booking status updates, messages, and task alerts.
* Learning history tracking and review submission after completed lessons.
* Google Calendar synchronization for confirmed tutoring sessions.

## Out of Scope Features

* In-person venue or transportation booking.
* Advanced learning management features such as quizzes, grading, certifications, or progress analytics beyond basic history tracking.
* Multi-currency payment gateways beyond VNPay.
* Offline access or native mobile applications.
* Third-party tutor marketplace aggregation or external tutor listing feeds.
* Built-in video conferencing or virtual classroom streaming.

## Modules

* Authentication and Authorization
* Tutor Search and Discovery
* Booking and Scheduling
* Payment Processing
* Reviews and Ratings
* Course and Material Management
* Tutor Verification
* Chat and Notification
* Job Posting and Recruitment
* Administration and Moderation
* Learning History and Reporting

## User Roles

* Guest: Browses tutors, courses, and public content without authentication.
* User: Registered account holder with profile management capabilities.
* Student: Learns or hires tutors, books lessons, pays online, posts jobs, and reviews tutors.
* Parent: Acts on behalf of a Student for booking and management purposes.
* Tutor: Offers teaching services, manages profile, schedules, courses, materials, and applies to jobs.
* Admin: Oversees platform operations, user management, verifications, job approvals, and booking exceptions.

## System Boundaries

### Inside the System

* User account creation, authentication, and profile management.
* Tutor profile publishing and course content management.
* Booking requests, schedule conflict validation, and calendar management.
* VNPay payment initiation and callback verification.
* Real-time chat and in-app notification generation.
* Tutor verification document upload and admin approval.
* Job posting and application workflows.
* Learning history tracking and review posting.

### Outside the System

* External payment gateway services (VNPay).
* Email/SMS OTP delivery providers.
* External cloud storage providers for document and material storage.
* Google Calendar API for optional calendar synchronization.
* External identity verification or third-party tutor accreditation services.

## Constraints

* The platform must use VNPay as the primary online payment gateway.
* Authentication must use JWT and BCrypt for password security.
* Uploaded material files are limited to 20MB maximum.
* booking confirmation depends on successful payment verification.
* Tutor verification requires administrative approval before full privilege access.
* The system must prevent duplicated or conflicting bookings.

## Assumptions

* Users have access to a modern web browser and internet connectivity.
* VNPay and Google Calendar services are available and reachable.
* Tutors provide authentic and valid verification documents.
* The platform is deployed in a secure cloud environment with HTTPS support.
* Students and Parents act within the platform terms and privacy policies.

## Business Goals

* Improve learner access to verified, qualified tutors through a centralized platform.
* Reduce scheduling friction and increase booking transparency.
* Enable reliable online payment and transaction validation.
* Support tutor credibility with verification, reviews, and course material delivery.
* Provide administrators with tools to manage trust, quality, and platform safety.

## Core Functionalities

* Register, authenticate, and manage user accounts.
* Search for and view tutor profiles and course offerings.
* Request, accept, reject, reschedule, and manage booking sessions.
* Process and verify VNPay payments for lessons.
* Exchange messages between Students and Tutors in real time.
* Upload and access course materials securely.
* Submit and display tutor reviews after lesson completion.
* Create and manage job posts and tutor recruitment postings.
* Administer user accounts, verifications, and job post approvals.
