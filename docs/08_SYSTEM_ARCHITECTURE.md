# TutorFinder System Architecture Document

## 1. High Level Architecture

* TutorFinder is designed as a web-based platform with a separation of concerns between frontend, backend, database, and external integrations.
* The architecture follows a layered design: presentation, API/application logic, domain services, data persistence, and external integration layers.
* Core components include: Client UI, API Gateway/Backend services, SQL Server database, WebSocket chat service, VNPay integration, Google Calendar integration, cloud storage for documents and materials, and notification services.
* The platform supports multiple user roles (Guests, Students, Tutors, Admins) and uses role-based access control to enforce permissions.

## 2. Frontend Architecture

* The frontend is a responsive web application that consumes backend APIs and WebSocket endpoints.
* It provides screens for authentication, tutor search, booking, payment, chat, notifications, course management, verification, and job posting.
* UI components are organized by feature modules: Authentication, Tutor Search, Booking/Schedule, Payment, Chat, Notifications, Reviews, Course Management, Tutor Verification, Job Posting, and Admin dashboards.
* The frontend handles client-side validation, form workflows, session storage for JWT, and presentation logic for API responses.
* It communicates with the backend via RESTful APIs for data operations and uses WebSocket for realtime chat updates.

## 3. Backend Architecture

* The backend exposes a REST API for the frontend and external services.
* It consists of discrete service modules aligned to business capabilities: AuthenticationService, UserService, TutorService, BookingService, PaymentService, ReviewService, CourseService, MaterialService, VerificationService, JobService, NotificationService, and ChatService.
* Each service encapsulates business rules and validation logic for its domain.
* The backend uses JWT-based authentication and authorization middleware to protect endpoints.
* It integrates with external systems such as VNPay, Google Calendar, email/SMS providers, and cloud storage.
* A WebSocket server or WebSocket-enabled API handles realtime chat messages and event push notifications.

## 4. Database Architecture

* The database is relational and follows SQL Server schema conventions.
* Core entities include Users, TutorProfiles, Bookings, Payments, Reviews, Courses, Materials, Notifications, JobPosts, JobApplications, TutorJobPosts, and OTPVerifications.
* The schema enforces referential integrity using primary keys, foreign keys, unique constraints, and check constraints.
* Data relationships reflect business workflows: Bookings link Students and Tutors; Payments associate with Bookings; Reviews tie to completed Bookings; Materials link to Courses; Notifications reference Users and optionally Bookings or Payments.
* Indexing is used on frequently queried fields such as user email, tutor search attributes, booking schedule dates, payment references, and notification read state.

## 5. Authentication Flow (JWT)

* User submits credentials to `/api/auth/login`.
* Backend verifies credentials and generates a JWT containing user ID, role, and expiration.
* JWT is returned to the client and stored in secure client-side storage (e.g. HTTP-only cookie or local storage depending on implementation).
* Subsequent API requests include the JWT in the Authorization header `Bearer <token>`.
* Middleware validates the JWT signature, expiration, and claims before granting access.
* Role-based authorization checks determine whether the user may perform the requested action.
* If the JWT is expired or invalid, the request is rejected with `401 Unauthorized`.

## 6. BCrypt Password Flow

* During registration, the backend hashes user passwords with BCrypt before storing them.
* The BCrypt flow includes salting and a configurable cost factor.
* The hashed password is persisted in the Users table as `PasswordHash`.
* During login, the backend compares the submitted password to the stored BCrypt hash using BCrypt verify.
* Plain text passwords are never stored or transmitted beyond the secure TLS channel.

## 7. VNPay Payment Flow

* Student initiates payment for a booking through the Payment module.
* Backend creates a payment order and redirects the customer to VNPay with a signed payload.
* User completes payment on VNPay, which then redirects back to the platform callback endpoint.
* Backend receives VNPay callback data and validates it using checksum validation logic.
* If validation passes and the VNPay status indicates success, backend updates Payment status and Booking status.
* If payment fails or checksum validation fails, backend records the failure and retains or rolls back the booking state as appropriate.
* Payment history is stored and available through API endpoints.

## 8. WebSocket Realtime Chat Architecture

* The realtime chat service uses WebSocket or an equivalent bidirectional transport.
* Chat connections are authenticated using JWT during handshake.
* Messages are routed to the relevant recipient session and persisted optionally for history retrieval.
* The chat service may be implemented as part of the backend API server or through a dedicated chat service layer.
* Offline messages are queued or stored and delivered when the recipient reconnects.
* Chat events may trigger notifications in the NotificationService.

## 9. Notification Architecture

* Notifications are generated by backend services for events such as booking status changes, payment updates, chat messages, and verification decisions.
* Notification records are stored in the Notifications table and include user recipient, content, related booking/payment references, and read state.
* The frontend polls or receives push updates for unread notifications.
* Notifications can be marked as read by the recipient.
* The architecture supports both in-app notification delivery and optional email/SMS delivery for critical alerts.

## 10. Google Calendar Synchronization Flow

* Tutors may connect their Google account to enable calendar sync.
* Backend stores OAuth tokens securely for Google Calendar access.
* When a booking is confirmed and sync is enabled, the backend creates or updates an event in Google Calendar using the Google Calendar API.
* Google Calendar flow includes authorization, refresh token handling, and error recovery.
* Sync failures are logged and retried without blocking core booking confirmation.
* Calendar events reflect session time, tutor/student names, and booking details.

## 11. Cloud Storage Integration

* Cloud storage is used for secure storage of tutor verification documents, course materials, and uploaded media.
* Files are stored in a cloud object storage service and referenced by secure URLs in the database.
* The backend generates signed or expiring URLs for downloads to protect unauthorized access.
* File uploads are validated for size and type before persistence.
* Access control logic ensures only authorized users can download course materials or verification documents.

## 12. API Communication Flow

* The frontend communicates with the backend via RESTful APIs over HTTPS.
* API requests include JWT authorization for protected routes.
* The backend returns structured JSON responses with status codes and error messages.
* Feature modules are exposed through dedicated API endpoints, e.g., `/api/tutors`, `/api/bookings`, `/api/payments`, `/api/reviews`, `/api/courses`, `/api/notifications`, `/api/job-posts`, `/api/auth`.
* The backend may use internal service calls to coordinate domain modules and external integrations.
* Data validation occurs at the API boundary and before domain business logic execution.

## 13. Security Layers

* Presentation Layer: Input validation, CSRF protection, secure storage of JWT, and HTTPS enforcement.
* API Layer: JWT authentication, role-based authorization, request validation, and rate limiting for sensitive endpoints.
* Business Logic Layer: Enforcement of booking rules, payment verification, review constraints, and access rights.
* Data Layer: Database constraints, foreign keys, unique indexes, and encryption for sensitive data where applicable.
* External Integration Layer: Secure communication with VNPay, Google Calendar, email/SMS providers, and cloud storage.
* Monitoring and Audit Layer: Logging of authentication events, payment transactions, booking actions, admin operations, and verification decisions.

## 14. Deployment Overview

* TutorFinder is deployed as cloud-hosted services.
* The frontend is served through a web server or CDN for static assets.
* The backend is hosted on application servers or containers behind a load balancer.
* The database runs in a managed SQL Server instance.
* Cloud storage and external API credentials are managed as secure configuration/secrets.
* Deployment environments include Development, Staging, and Production.
* Separate VNPay sandbox and production credentials are used for payment testing and live transactions.
* Monitoring, logging, and alerting are configured to track service health and errors.

## 15. Module Interactions

* AuthenticationService validates users and issues JWTs to the frontend.
* TutorService manages tutor profiles and search metadata.
* BookingService enforces schedule conflict rules and lifecycle transitions.
* PaymentService interacts with VNPay and updates booking confirmation.
* ReviewService validates completion and records feedback.
* CourseService and MaterialService manage courses and file-based resources.
* VerificationService handles tutor document submission and admin approval.
* JobService manages job post creation, tutor applications, and moderation.
* NotificationService creates and delivers event-based notifications.
* ChatService routes real-time messages and persists conversation history.

## 16. Service Responsibilities

### AuthenticationService
* Handle registration, login, password reset, OTP issuance, and token renewal.
* Enforce password hashing and session security.

### UserService
* Manage user profiles, roles, statuses, and account settings.
* Support profile updates and user-specific queries.

### TutorService
* Manage tutor-specific profile fields, availability, verification status, and search data.

### BookingService
* Create, update, cancel, and validate booking requests.
* Enforce availability and conflict rules.
* Integrate with calendar sync and notifications.

### PaymentService
* Initiate VNPay payments, verify callback results, and persist transaction history.
* Update booking payment state and notify users.

### ReviewService
* Validate review eligibility and prevent duplicates.
* Persist reviews and update tutor rating aggregates.

### CourseService and MaterialService
* Manage course definitions and learning material metadata.
* Validate uploads and enforce download access controls.

### VerificationService
* Persist tutor verification submissions and manage review workflow.
* Notify admins and tutors of verification status changes.

### JobService
* Manage student job posts and tutor applications.
* Enforce unique application and admin moderation rules.

### NotificationService
* Generate, store, and deliver notifications for key events.
* Support read/unread state and related entity linking.

### ChatService
* Authenticate and maintain WebSocket connections.
* Route messages between students and tutors in realtime.
* Persist chat history selectively and trigger notifications.

## 17. Architecture Explanation for Developers

* The architecture is intentionally modular to separate concerns and simplify maintenance.
* Each major feature has a dedicated backend module that owns its domain logic and data contracts.
* External integrations are abstracted behind service interfaces so payment, calendar, storage, and messaging dependencies can be tested independently.
* Security is enforced at multiple layers, with JWT tokens securing communication and database constraints protecting data integrity.
* The design supports incremental feature expansion without introducing unrelated modules.
* Developers should focus on the service responsibility boundaries when adding new features or debugging workflows.

---

This document aligns with the TutorFinder master specification and describes the platform architecture in developer-focused detail.