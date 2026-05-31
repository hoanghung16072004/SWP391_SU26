# TutorFinder AI Context

## Project Overview

TutorFinder is an online tutoring marketplace that connects Students/Parents, Tutors, and Admins. The platform supports tutor discovery, lesson booking and scheduling, VNPay payment processing, realtime chat, tutor verification, course and material management, job posting, notifications, and administrative moderation.

The system is designed as a web application with a frontend SPA, a backend REST API, a relational database, and integrations for VNPay, Google Calendar, file storage, and realtime chat transport.

## Tech Stack

- Frontend: modern web single-page application (SPA) architecture
- Backend: RESTful API server with modular domain services
- Database: relational SQL database following the ERD constraints
- Authentication: JWT-based authentication
- Authorization: role-based access control (RBAC)
- Realtime: WebSocket or equivalent realtime transport for chat
- External integrations: VNPay payment gateway, Google Calendar synchronization, email/SMS providers, cloud storage for uploaded files

## Architecture Rules

- Follow a layered architecture: presentation, API/application logic, domain services, data persistence, external integrations.
- Keep services modular by domain: authentication, users, tutors, bookings, payments, reviews, courses/materials, verification, jobs, notifications, chat.
- Enforce API contracts exactly as defined in `/docs/09_API_SPEC.md`.
- Keep the frontend responsible for presentation, validation hints, and API consumption; business rules belong in backend services.
- Keep the backend responsible for validation, state transitions, authorization, data integrity, external integrations, and notification generation.
- All external integrations must be abstracted behind service adapters so they can be mocked or replaced without affecting core business logic.
- Do not invent features beyond the documented scope.

## Coding Conventions

- Use clear, self-documenting names for variables, functions, services, and models.
- Keep each module focused on a single responsibility.
- Prefer explicit, strongly-typed data contracts for API requests and responses.
- Keep logic close to the domain it belongs to and avoid leaking domain rules across unrelated modules.
- Document assumptions and validation rules in code comments where necessary.
- Use consistent formatting and naming conventions within frontend and backend code.
- Favor composition over inheritance for reusable behavior.

## Frontend Conventions

- Structure frontend code by feature modules rather than by technical type alone.
- Keep UI components reusable and small: form controls, cards, buttons, dialog modals, status badges, lists.
- Use a shared styles/components layer for authentication, search, booking, payment, chat, notification, course, and admin UI patterns.
- Implement client-side validation to improve UX, but never replace backend validation.
- Store JWT tokens securely, using a client-side storage strategy that aligns with security best practices.
- Use route-based authorization to hide UI actions not available to the current role.
- Adhere strictly to the screen behavior described in `/docs/13_SCREEN_DETAILS.md`.

## Backend Conventions

- Keep controllers or route handlers thin; delegate orchestration to domain services.
- Enforce validation and business rules in backend services or middleware.
- Implement booking status lifecycle transitions with explicit state validation.
- Keep payment creation and callback processing idempotent and checksum-verified.
- Persist OTPs, verification requests, bookings, payments, reviews, notifications, job posts, and job applications as defined in the ERD.
- Use role-based authorization on all protected routes.
- Log security-sensitive events, such as failed login attempts, payment verification failures, and admin actions.
- Use transactions for operations that update multiple related entities, especially booking/payment flows.

## API Conventions

- Base route prefix: `/api`.
- Use JSON request and response bodies except for VNPay callback form-encoded data.
- Require `Authorization: Bearer <token>` for protected endpoints.
- Return structured errors with `code`, `message`, and optional `details`.
- Use standard HTTP response codes: `200`, `201`, `400`, `401`, `403`, `404`, `409`, `422`, `500` as appropriate.
- Follow the endpoint definitions, request/response formats, and validation rules in `/docs/09_API_SPEC.md`.
- Keep endpoint behavior consistent with the use cases in `/docs/03_SRS_USE_CASES.md`.

## Database Conventions

- Follow the ERD in `/docs/11_ERD.md` strictly.
- Use foreign keys and unique constraints to enforce relationships and business invariants.
- Keep `Users` as the central entity and maintain separate tutor profile data in `TutorProfiles`.
- Respect the relationships between `Bookings`, `Payments`, `Reviews`, `Courses`, `Materials`, `Notifications`, `JobPosts`, `JobApplications`, and `OTPVerifications`.
- Use associative tables rather than implicit many-to-many relationships when a join entity is required.
- Store payment transaction status, booking lifecycle state, tutor verification status, and job post approval status explicitly.
- Protect uploaded file references with secure URLs or signed access tokens.

## Authentication Rules

- Authenticate users with email/password and JWT issuance.
- Hash passwords with BCrypt before storing them.
- Use OTP verification for registration and password reset.
- Expire JWTs after a configurable timeout and reject invalid or expired tokens.
- Protect the login and registration flows from brute-force attacks by monitoring repeated failed attempts.
- Ensure all authentication paths are consistent with `/docs/06_FEATURE_SPECS.md` and `/docs/09_API_SPEC.md`.

## Authorization Rules

- Enforce role-based authorization using the role matrix in `/docs/12_ROLE_PERMISSION_MATRIX.md`.
- Restrict guest access to public tutor search, profile viewing, and content pages.
- Allow authenticated users to manage only their own profiles and data.
- Grant students/parents booking, payment, review, and job post creation rights.
- Grant tutors profile, schedule, course, material, application, and verification upload rights.
- Grant admins full moderation rights for users, categories, tutor verification, job approval, and booking management.
- Enforce access checks on every API endpoint, including resource ownership and role-specific actions.

## Reusable Component Rules

- Build UI components for shared patterns: forms, inputs, search filters, tutor cards, booking widgets, status chips, notification items, chat message bubbles, tables, dialogs.
- Keep reusable components generic and parameterized so they can be used across screens without embedded business assumptions.
- Reuse backend utility components for validation, error formatting, pagination, authorization checks, and notification creation.
- Avoid duplication by placing shared UI and service logic in common modules.

## Validation Rules

- Validate all input on both frontend and backend.
- Enforce email format and uniqueness, password strength, required fields, numeric ranges, and valid date/time ranges.
- Validate booking requests against schedule conflicts and future times.
- Validate payment amounts against booking totals.
- Validate tutor verification uploads for required document categories and file size/type limits.
- Validate job applications for duplicate submissions and approved job post state.
- Validate review eligibility only for completed bookings.
- Keep validation behavior aligned with `/docs/06_FEATURE_SPECS.md`, `/docs/03_SRS_USE_CASES.md`, and `/docs/09_API_SPEC.md`.

## Error Handling Rules

- Return clear, user-friendly error messages from the API.
- Distinguish validation errors (`400`), authentication/authorization failures (`401`/`403`), resource not found (`404`), conflicts (`409`), and unprocessable actions (`422`).
- Do not expose internal implementation details or stack traces in API responses.
- Log internal errors for diagnostics and monitor gateway failures.
- Handle external integration failures gracefully and do not leave domain state inconsistent.
- Surface retry guidance for recoverable failures, such as payment processing or chat connectivity.

## Response Wrapper Standards

- Use a consistent JSON response shape for successful results and errors.
- Success responses may include `data`, `items`, `total`, and metadata as appropriate.
- Error responses must include:
  - `code` (machine-friendly identifier)
  - `message` (human-readable summary)
  - optional `details` for field-level validation issues
- Example success response:
  ```json
  {
    "data": { "userId": 123, "email": "a@example.com" }
  }
  ```
- Example paged response:
  ```json
  {
    "items": [ ... ],
    "total": 42
  }
  ```
- Example error response:
  ```json
  {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request payload.",
    "details": { "email": "Email is required." }
  }
  ```

## Folder Structure Conventions

- Root
  - `/frontend` - frontend SPA code and UI modules
  - `/backend` - backend API services and domain logic
  - `/docs` - source of truth documentation
  - `AI_CONTEXT.md` - project architecture and conventions
- Frontend should be organized by feature or domain module, with shared component and utility folders.
- Backend should separate API routes/controllers, services, repositories/data access, models, middleware, and integration adapters.
- Keep documentation files in `/docs` and do not duplicate requirements elsewhere.
- Keep cross-cutting concerns, such as auth, validation, error handling, and response wrappers, in shared backend modules.

## Clean Architecture Rules

- Keep the core domain independent from UI, framework, and infrastructure details.
- Define use cases and business rules in application services.
- Keep external dependencies behind interfaces or adapters.
- Keep controllers/adapters thin and delegate business orchestration to services.
- Keep data access isolated from business logic using repository patterns or data mappers.
- Do not let infrastructure details leak into domain entities or use-case code.

## SOLID Principles

- Single Responsibility: each module, class, and component should have one reason to change.
- Open/Closed: design services and components so they can be extended without modifying existing behavior.
- Liskov Substitution: use abstractions that allow interchangeable implementation without altering expected behavior.
- Interface Segregation: prefer small, cohesive interfaces over large ones.
- Dependency Inversion: depend on abstractions for external systems, not concrete implementations.

## Source of Truth Documents

Primary source documents for this project:

- `/docs/00_MASTER_SPEC.md`
- `/docs/03_SRS_USE_CASES.md`
- `/docs/06_FEATURE_SPECS.md`
- `/docs/08_SYSTEM_ARCHITECTURE.md`
- `/docs/09_API_SPEC.md`
- `/docs/11_ERD.md`
- `/docs/12_ROLE_PERMISSION_MATRIX.md`
- `/docs/13_SCREEN_DETAILS.md`

Other supporting references:

- `/docs/01_CONTEXT.md`
- `/docs/02_PRODUCT_SCOPE.md`
- `/docs/04_REQUIREMENTS.md`
- `/docs/05_DATABASE_SPEC.md`
- `/docs/10_SECURITY_SPEC.md`

## Guardrails

- Never add functionality beyond what the documentation defines.
- When in doubt, refer to the ERD, role matrix, screen spec, and API spec as authoritative.
- Do not assume additional roles, screens, features, or APIs beyond the documented scope.
- Keep all implementation decisions consistent with documented workflows, permissions, and entity relationships.
