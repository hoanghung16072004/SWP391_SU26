# TutorFinder Role Permission Matrix

This document defines the access control matrix for TutorFinder roles based on the master specification. It clarifies which features and actions are available to each role and highlights restricted operations.

## 1. Roles

* Guest
* User
* Student
* Parent
* Tutor
* Admin
* System

## 2. Permission Matrix

### 2.1 Guest

| Feature | Allowed Actions | Restricted Actions | CRUD Permissions | Booking Permissions | Payment Permissions | Review Permissions | Job Post Permissions | Admin Permissions |
|---|---|---|---|---|---|---|---|---|
| Authentication | Register, view login, request password reset | Login requires registered account | Create own account only | None | None | None | View public job board only | None |
| Tutor Search | Search tutors, view tutor profiles, view course list, view course detail | Save favorites, book tutors | Read only | None | None | None | None | None |
| Content Pages | View About Us, Contact page | None | Read only | None | None | None | None | None |

### 2.2 User

| Feature | Allowed Actions | Restricted Actions | CRUD Permissions | Booking Permissions | Payment Permissions | Review Permissions | Job Post Permissions | Admin Permissions |
|---|---|---|---|---|---|---|---|---|
| Profile | Manage own profile, change password, view settings | Access other users' profiles | Read/Update own profile | None | None | None | None | None |
| Authentication | Login, logout, reset password | Register as another user | Create own reset requests | None | None | None | None | None |

### 2.3 Student / Parent

| Feature | Allowed Actions | Restricted Actions | CRUD Permissions | Booking Permissions | Payment Permissions | Review Permissions | Job Post Permissions | Admin Permissions |
|---|---|---|---|---|---|---|---|---|
| Tutor Search | Search tutors, view profiles, save favorites | Edit tutor information | Read only | None | None | None | None | None |
| Booking | Create booking requests, manage own schedules, cancel bookings | Manage tutor schedules | Create/Read/Update/Delete own bookings | Create, read, cancel own bookings | Pay for own bookings, view own payment history | Submit reviews for completed lessons | Create job posts, manage own job posts, select tutor applications | None |
| Reviews | Submit reviews after completed lessons, view tutor reviews | Review without completed booking | Create own reviews | None | None | Create/Read own reviews | None | None |
| Job Posts | Create tutor-finding posts, manage own posts | Approve public job posts | Create/Read/Update/Delete own posts | None | None | None | Create own posts, view applications | None |
| Course/Materials | View course list and details | Upload materials | Read only | None | None | None | None | None |

### 2.4 Tutor

| Feature | Allowed Actions | Restricted Actions | CRUD Permissions | Booking Permissions | Payment Permissions | Review Permissions | Job Post Permissions | Admin Permissions |
|---|---|---|---|---|---|---|---|---|
| Tutor Profile | Update tutor profile, manage courses, upload materials, apply to jobs | Edit student or other tutor profiles | Create/Read/Update own tutor profile and courses | None | None | None | Create tutor recruitment posts | None |
| Booking | Manage own teaching schedules, respond to booking requests, reschedule or reject | Book students | Read/Update own schedule and requests | Accept/Reject/Reschedule incoming requests | None | None | Apply for job posts, manage applications | None |
| Payment | View payment history for own students? (as tutor) | Initiate student payments | Read only relevant payments | None | Read payment confirmation for sessions | None | None | None |
| Reviews | View own tutor reviews, receive ratings | Submit reviews for students | Read only | None | None | Read tutor reviews | None | None |
| Job Posting | Apply for tutoring jobs, create recruitment posts | Approve postings | Create/Read own applications and tutor job posts | None | None | None | Create own tutor job posts | None |
| Verification | Upload verification documents | Approve verification | Create/Read own verification requests | None | None | None | None | None |

### 2.5 Admin

| Feature | Allowed Actions | Restricted Actions | CRUD Permissions | Booking Permissions | Payment Permissions | Review Permissions | Job Post Permissions | Admin Permissions |
|---|---|---|---|---|---|---|---|---|
| User Management | Manage users, activate/suspend accounts, assign roles | None | Read/Update/Delete any user | None | None | None | None | Full admin control |
| Categories | Manage categories and course types | None | Create/Read/Update/Delete categories | None | None | None | None | Full admin control |
| Verification | Approve or reject tutor verification requests | Upload own tutor docs | Read/Update verification status | None | None | None | None | Full admin control |
| Job Moderation | Approve or reject job posts | Create job posts as student | Read/Update job post status | None | None | None | Approve/reject public job posts | Full admin control |
| Booking Management | Cancel or adjust bookings manually | Book sessions | Read/Update/Delete bookings as needed | Override bookings | None | None | None | Full admin control |
| System | Generate notifications, manage data integrity | End users only | System-level actions | System-triggered notifications and status changes | System-triggered payment validation and logging | System-triggered review and moderation notifications | System-triggered job post lifecycle updates | System-level actions |

### 2.6 System

| Feature | Allowed Actions | Restricted Actions | CRUD Permissions | Booking Permissions | Payment Permissions | Review Permissions | Job Post Permissions | Admin Permissions |
|---|---|---|---|---|---|---|---|---|
| Notifications | Send system notifications for booking, payment, chat, and verification events | Manual admin-only actions | Create system notifications | Update booking statuses automatically | Validate payment callbacks, update payment states | Generate review-related notifications | Trigger job post status notifications | Operate across modules |
| Payment Processing | Execute VNPay callback verification and booking state updates | Manual user payment input | Create/Update payment records | Confirm bookings post-payment | Validate VNPay checksum and status | None | None | System-level processing |
| Chat | Route realtime messages, persist chat history | Unauthorized access | Create/Update conversation records | None | None | None | None | System-level messaging |
| Schedule Sync | Sync confirmed bookings to Google Calendar | Unauthenticated sync | Create calendar events | None | None | None | None | System-level sync |

## 3. Summary by Role

* **Guest:** Read-only public content and registration flows.
* **User:** Basic account management and authentication capabilities.
* **Student/Parent:** Booking, payment, reviews, job posts, and personal management.
* **Tutor:** Tutor profile management, schedule handling, course materials, job applications, and verification upload.
* **Admin:** Full system moderation, user and content management, verification approvals, and booking oversight.
* **System:** Internal process permissions for integrated services, notifications, payment callbacks, chat routing, and calendar synchronization.

This role permission matrix aligns with the TutorFinder use cases and provides clear access control guidance for developers and stakeholders.