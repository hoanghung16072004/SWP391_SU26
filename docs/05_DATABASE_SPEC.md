# TutorFinder Database Design Document

## 1. Database Overview

The TutorFinder database is designed to support the core online tutoring marketplace and learning management platform. The schema uses SQL Server conventions, with normalized tables for users, tutors, bookings, payments, reviews, courses, materials, notifications, and job postings. The design focuses on referential integrity, clear relationships, and query performance for search, booking, payment, and notification workflows.

## 2. Tables

### 2.1 Users

| Column | Data Type | PK | FK | Nullable | Constraints | Description |
|---|---|:---:|:---:|:---:|---|---|
| UserId | INT | YES | NO | NO | IDENTITY(1,1) | Primary key for users |
| FullName | NVARCHAR(200) | NO | NO | NO |  | User display name |
| Email | NVARCHAR(256) | NO | NO | NO | UNIQUE | Login and contact email |
| PasswordHash | NVARCHAR(512) | NO | NO | NO |  | BCrypt-hashed password |
| Role | NVARCHAR(50) | NO | NO | NO |  | Role values: Guest/User/Student/Tutor/Admin |
| AvatarUrl | NVARCHAR(512) | NO | NO | YES |  | Optional profile image URL |
| Status | NVARCHAR(50) | NO | NO | NO |  | Active/Inactive/Suspended |
| CreatedAt | DATETIME2(7) | NO | NO | NO | DEFAULT SYSUTCDATETIME() | Record creation timestamp |
| UpdatedAt | DATETIME2(7) | NO | NO | YES |  | Last update timestamp |

### 2.2 TutorProfiles

| Column | Data Type | PK | FK | Nullable | Constraints | Description |
|---|---|:---:|:---:|:---:|---|---|
| TutorProfileId | INT | YES | NO | NO | IDENTITY(1,1) | Primary key for tutor profile |
| TutorId | INT | NO | YES | NO | REFERENCES Users(UserId) ON DELETE CASCADE | User reference for tutor profile |
| Bio | NVARCHAR(MAX) | NO | NO | YES |  | Tutor biography and introduction |
| Experience | NVARCHAR(500) | NO | NO | YES |  | Experience summary |
| Subjects | NVARCHAR(500) | NO | NO | YES |  | Comma-separated subject list or keywords |
| PricePerHour | DECIMAL(18,2) | NO | NO | YES | CHECK (PricePerHour >= 0) | Tutor hourly rate |
| VerificationStatus | NVARCHAR(50) | NO | NO | NO | DEFAULT 'Pending' | Pending/Verified/Rejected |
| TeachingMethod | NVARCHAR(100) | NO | NO | YES |  | e.g. Online/In-person/Hybrid |
| Location | NVARCHAR(200) | NO | NO | YES |  | Tutor teaching location |
| RatingAverage | DECIMAL(3,2) | NO | NO | YES | CHECK (RatingAverage >= 0 AND RatingAverage <= 5) | Aggregate rating |
| RatingCount | INT | NO | NO | NO | DEFAULT 0 | Total number of ratings |
| CreatedAt | DATETIME2(7) | NO | NO | NO | DEFAULT SYSUTCDATETIME() | Creation timestamp |
| UpdatedAt | DATETIME2(7) | NO | NO | YES |  | Last update timestamp |

### 2.3 Bookings

| Column | Data Type | PK | FK | Nullable | Constraints | Description |
|---|---|:---:|:---:|:---:|---|---|
| BookingId | INT | YES | NO | NO | IDENTITY(1,1) | Primary key for bookings |
| StudentId | INT | NO | YES | NO | REFERENCES Users(UserId) ON DELETE RESTRICT | Student who requests the booking |
| TutorId | INT | NO | YES | NO | REFERENCES Users(UserId) ON DELETE RESTRICT | Tutor assigned to the booking |
| CourseId | INT | NO | YES | YES | REFERENCES Courses(CourseId) ON DELETE SET NULL | Optional associated course |
| ScheduleStart | DATETIME2(7) | NO | NO | NO |  | Lesson start time |
| ScheduleEnd | DATETIME2(7) | NO | NO | NO |  | Lesson end time |
| Status | NVARCHAR(50) | NO | NO | NO | DEFAULT 'Pending' | Pending/Accepted/Rejected/Completed/Cancelled |
| RequestedAt | DATETIME2(7) | NO | NO | NO | DEFAULT SYSUTCDATETIME() | Booking request timestamp |
| UpdatedAt | DATETIME2(7) | NO | NO | YES |  | Booking update timestamp |
| Notes | NVARCHAR(MAX) | NO | NO | YES |  | Optional booking notes |

### 2.4 Payments

| Column | Data Type | PK | FK | Nullable | Constraints | Description |
|---|---|:---:|:---:|:---:|---|---|
| PaymentId | INT | YES | NO | NO | IDENTITY(1,1) | Primary key for payments |
| BookingId | INT | NO | YES | NO | REFERENCES Bookings(BookingId) ON DELETE CASCADE | Associated booking |
| StudentId | INT | NO | YES | NO | REFERENCES Users(UserId) ON DELETE RESTRICT | Paying student |
| Amount | DECIMAL(18,2) | NO | NO | NO | CHECK (Amount >= 0) | Payment amount |
| PaymentMethod | NVARCHAR(50) | NO | NO | NO | DEFAULT 'VNPay' | Payment gateway or method |
| TransactionId | NVARCHAR(100) | NO | NO | YES | UNIQUE | External transaction identifier |
| Status | NVARCHAR(50) | NO | NO | NO | DEFAULT 'Pending' | Pending/Success/Failed |
| PaymentDate | DATETIME2(7) | NO | NO | YES |  | Payment completion timestamp |
| CreatedAt | DATETIME2(7) | NO | NO | NO | DEFAULT SYSUTCDATETIME() | Record creation timestamp |

### 2.5 Reviews

| Column | Data Type | PK | FK | Nullable | Constraints | Description |
|---|---|:---:|:---:|:---:|---|---|
| ReviewId | INT | YES | NO | NO | IDENTITY(1,1) | Primary key for reviews |
| StudentId | INT | NO | YES | NO | REFERENCES Users(UserId) ON DELETE RESTRICT | Student leaving the review |
| TutorId | INT | NO | YES | NO | REFERENCES Users(UserId) ON DELETE RESTRICT | Tutor being reviewed |
| BookingId | INT | NO | YES | NO | REFERENCES Bookings(BookingId) ON DELETE CASCADE | Completed booking reference |
| Rating | INT | NO | NO | NO | CHECK (Rating BETWEEN 1 AND 5) | Star rating |
| Comment | NVARCHAR(MAX) | NO | NO | YES |  | Optional review comment |
| CreatedAt | DATETIME2(7) | NO | NO | NO | DEFAULT SYSUTCDATETIME() | Review timestamp |

### 2.6 Courses

| Column | Data Type | PK | FK | Nullable | Constraints | Description |
|---|---|:---:|:---:|:---:|---|---|
| CourseId | INT | YES | NO | NO | IDENTITY(1,1) | Primary key for courses |
| TutorId | INT | NO | YES | NO | REFERENCES Users(UserId) ON DELETE CASCADE | Owner tutor |
| Title | NVARCHAR(250) | NO | NO | NO |  | Course title |
| Description | NVARCHAR(MAX) | NO | NO | YES |  | Course description |
| Price | DECIMAL(18,2) | NO | NO | NO | CHECK (Price >= 0) | Course price |
| Status | NVARCHAR(50) | NO | NO | NO | DEFAULT 'Published' | Published/Draft/Archived |
| CreatedAt | DATETIME2(7) | NO | NO | NO | DEFAULT SYSUTCDATETIME() | Creation timestamp |
| UpdatedAt | DATETIME2(7) | NO | NO | YES |  | Last update timestamp |

### 2.7 Materials

| Column | Data Type | PK | FK | Nullable | Constraints | Description |
|---|---|:---:|:---:|:---:|---|---|
| MaterialId | INT | YES | NO | NO | IDENTITY(1,1) | Primary key for learning materials |
| CourseId | INT | NO | YES | NO | REFERENCES Courses(CourseId) ON DELETE CASCADE | Associated course |
| UploadedBy | INT | NO | YES | NO | REFERENCES Users(UserId) ON DELETE RESTRICT | Tutor who uploaded the file |
| FileName | NVARCHAR(255) | NO | NO | NO |  | Original file name |
| FileUrl | NVARCHAR(512) | NO | NO | NO |  | Secure storage URL |
| FileSizeBytes | BIGINT | NO | NO | NO | CHECK (FileSizeBytes <= 20971520) | File size limit 20MB |
| ContentType | NVARCHAR(100) | NO | NO | NO |  | MIME type |
| CreatedAt | DATETIME2(7) | NO | NO | NO | DEFAULT SYSUTCDATETIME() | Upload timestamp |

### 2.8 Notifications

| Column | Data Type | PK | FK | Nullable | Constraints | Description |
|---|---|:---:|:---:|:---:|---|---|
| NotificationId | INT | YES | NO | NO | IDENTITY(1,1) | Primary key for notifications |
| UserId | INT | NO | YES | NO | REFERENCES Users(UserId) ON DELETE CASCADE | Recipient user |
| Content | NVARCHAR(MAX) | NO | NO | NO |  | Notification message body |
| IsRead | BIT | NO | NO | NO | DEFAULT 0 | Read/unread flag |
| RelatedBookingId | INT | NO | YES | YES | REFERENCES Bookings(BookingId) ON DELETE SET NULL | Optional related booking |
| RelatedPaymentId | INT | NO | YES | YES | REFERENCES Payments(PaymentId) ON DELETE SET NULL | Optional related payment |
| CreatedAt | DATETIME2(7) | NO | NO | NO | DEFAULT SYSUTCDATETIME() | Notification creation timestamp |

### 2.9 JobPosts

| Column | Data Type | PK | FK | Nullable | Constraints | Description |
|---|---|:---:|:---:|:---:|---|---|
| JobPostId | INT | YES | NO | NO | IDENTITY(1,1) | Primary key for student job posts |
| StudentId | INT | NO | YES | NO | REFERENCES Users(UserId) ON DELETE RESTRICT | Student creating the job post |
| SubjectCode | NVARCHAR(100) | NO | NO | YES |  | Subject or curriculum reference |
| GradeLevel | NVARCHAR(100) | NO | NO | YES |  | Grade or class level |
| LearningMethod | NVARCHAR(100) | NO | NO | YES |  | e.g. Online/In-person/Hybrid |
| Location | NVARCHAR(200) | NO | NO | YES |  | Preferred lesson location |
| Status | NVARCHAR(50) | NO | NO | NO | DEFAULT 'Pending' | Pending/Approved/Rejected/Closed |
| CreatedAt | DATETIME2(7) | NO | NO | NO | DEFAULT SYSUTCDATETIME() | Creation timestamp |
| UpdatedAt | DATETIME2(7) | NO | NO | YES |  | Last update timestamp |

### 2.10 JobApplications

| Column | Data Type | PK | FK | Nullable | Constraints | Description |
|---|---|:---:|:---:|:---:|---|---|
| ApplicationId | INT | YES | NO | NO | IDENTITY(1,1) | Primary key for applications |
| TutorId | INT | NO | YES | NO | REFERENCES Users(UserId) ON DELETE RESTRICT | Applying tutor |
| JobPostId | INT | NO | YES | NO | REFERENCES JobPosts(JobPostId) ON DELETE CASCADE | Target job post |
| Status | NVARCHAR(50) | NO | NO | NO | DEFAULT 'Pending' | Pending/Accepted/Rejected |
| AppliedAt | DATETIME2(7) | NO | NO | NO | DEFAULT SYSUTCDATETIME() | Application timestamp |
| CONSTRAINT UQ_JobApplication_Tutor_Post UNIQUE (TutorId, JobPostId) |  |  |  |  |  | Prevent duplicate applications |

### 2.11 TutorJobPosts

| Column | Data Type | PK | FK | Nullable | Constraints | Description |
|---|---|:---:|:---:|:---:|---|---|
| TutorJobPostId | INT | YES | NO | NO | IDENTITY(1,1) | Primary key for tutor recruitment posts |
| TutorId | INT | NO | YES | NO | REFERENCES Users(UserId) ON DELETE CASCADE | Tutor creating the recruitment post |
| Subject | NVARCHAR(200) | NO | NO | NO |  | Subject offered in the tutor class |
| TuitionFee | DECIMAL(18,2) | NO | NO | NO | CHECK (TuitionFee >= 0) | Fee for the class or course |
| Status | NVARCHAR(50) | NO | NO | NO | DEFAULT 'Published' | Published/Draft/Archived |
| CreatedAt | DATETIME2(7) | NO | NO | NO | DEFAULT SYSUTCDATETIME() | Creation timestamp |
| UpdatedAt | DATETIME2(7) | NO | NO | YES |  | Last update timestamp |

### 2.12 OTPVerifications

| Column | Data Type | PK | FK | Nullable | Constraints | Description |
|---|---|:---:|:---:|:---:|---|---|
| VerificationId | INT | YES | NO | NO | IDENTITY(1,1) | Primary key for OTP verifications |
| UserId | INT | NO | YES | NO | REFERENCES Users(UserId) ON DELETE CASCADE | User associated with OTP |
| Code | NVARCHAR(20) | NO | NO | NO |  | OTP code value |
| Purpose | NVARCHAR(50) | NO | NO | NO |  | Registration/PasswordReset |
| IsUsed | BIT | NO | NO | NO | DEFAULT 0 | One-time use flag |
| ExpiresAt | DATETIME2(7) | NO | NO | NO |  | Expiration timestamp |
| CreatedAt | DATETIME2(7) | NO | NO | NO | DEFAULT SYSUTCDATETIME() | Issue timestamp |

## 3. Relationships

### 3.1 Entity Relationships

* Users are the central entity. Students, Tutors, and Admins are distinguished by the Role field.
* TutorProfiles are one-to-one with Tutor Users.
* Courses belong to a Tutor and may be associated with Bookings.
* Materials belong to Courses and are uploaded by Tutors.
* Notifications belong to Users and may optionally reference Bookings or Payments.

### 3.2 Booking Relationships

* Bookings link Students and Tutors through StudentId and TutorId.
* Bookings may be associated with Courses when the lesson is part of a course offering.
* Booking status transitions are tracked in the Status field.
* Booking schedule conflict validation is enforced by `ScheduleStart`/`ScheduleEnd` constraints and application logic.

### 3.3 Payment Relationships

* Payments reference a Booking and the paying Student.
* Bookings are confirmed only after successful Payment status transition.
* Payment history is retained for audit and student review.

### 3.4 Notification Relationships

* Notifications reference the recipient User.
* Notifications may optionally relate to a Booking or Payment event.
* Notification delivery and read status are tracked in IsRead.

### 3.5 Review Relationships

* Reviews reference the Student who authored the review and the Tutor who received it.
* Reviews are tied to a completed Booking to ensure eligibility.
* Tutor rating aggregates may be derived from the Reviews table.

## 4. Constraints

* User email must be unique and non-null.
* TutorProfile.TutorId must reference a valid Tutor user.
* Booking schedule times must be validated to avoid overlap; enforce in application logic complemented by database constraints where possible.
* Payment.TransactionId must be unique when provided.
* Review entries must reference a completed Booking and enforce one review per booking in application logic.
* Material files must not exceed 20MB, enforced by FileSizeBytes checks.
* JobApplications must be unique for each Tutor/JobPost pair via unique constraint.

## 5. Index Suggestions

| Table | Suggested Index | Purpose |
|---|---|---|
| Users | IX_Users_Email | Rapid login and duplicate email checks |
| Users | IX_Users_Role_Status | Quickly filter Tutors, Students, and active users |
| TutorProfiles | IX_TutorProfiles_Subjects | Support tutor search by subject keywords |
| TutorProfiles | IX_TutorProfiles_VerificationStatus | Filter verified tutors quickly |
| Bookings | IX_Bookings_StudentId | Retrieve student bookings efficiently |
| Bookings | IX_Bookings_TutorId | Retrieve tutor bookings efficiently |
| Bookings | IX_Bookings_ScheduleStart_End | Conflict checks and calendar queries |
| Payments | IX_Payments_BookingId | Access payment details for bookings |
| Payments | IX_Payments_StudentId | Retrieve student payment history |
| Reviews | IX_Reviews_TutorId | Fetch tutor feedback and rating aggregates |
| Courses | IX_Courses_TutorId | Fetch tutor course listings quickly |
| Materials | IX_Materials_CourseId | Retrieve course materials efficiently |
| Notifications | IX_Notifications_UserId_IsRead | Display unread notifications quickly |
| JobPosts | IX_JobPosts_Status | Filter pending or approved posts efficiently |
| JobApplications | UQ_JobApplication_Tutor_Post | Prevent duplicate applications |

## 6. Entity Relationship Summary

The TutorFinder schema follows a normalized relational design with Users as the core entity. Tutors and Students share the same Users table and are differentiated by `Role`. Business entities such as Bookings, Payments, Reviews, Courses, Materials, Notifications, JobPosts, JobApplications, and OTPVerifications each maintain direct foreign key relationships to Users or primary business tables. This approach ensures data integrity, supports auditability, and enables search and reporting operations aligned with the system use cases.

## 7. Schema Notes

* Use `DATETIME2(7)` for timestamp precision.
* Use `NVARCHAR` for multilingual support, particularly Vietnamese and English content.
* Use `IDENTITY` columns for surrogate primary keys.
* Implement cascading delete or restrict behavior deliberately: retain payments and reviews on booking deletion based on business rules.
* Consider adding filtered indexes on `Status` columns for Booking, Payment, and JobPost tables when query patterns concentrate on active records.
