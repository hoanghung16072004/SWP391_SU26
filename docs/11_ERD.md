# TutorFinder Entity Relationship Document

## 1. Entity List

| Entity | Description |
|---|---|
| Users | Core user accounts for Guests, Students, Tutors, and Admins. |
| TutorProfiles | Tutor-specific profile details and verification status. |
| Bookings | Tutoring session requests, schedule, and lifecycle state. |
| Payments | Payment transactions associated with bookings. |
| Reviews | Student feedback and ratings for Tutors after completed sessions. |
| Courses | Tutor-created course offerings and descriptions. |
| Materials | Learning materials uploaded for courses. |
| Notifications | In-app alerts for users tied to events. |
| JobPosts | Student-created tutor request postings. |
| JobApplications | Tutor applications for student job posts. |
| TutorJobPosts | Tutor-created recruitment posts for classes. |
| OTPVerifications | One-time password records for registration and password reset. |

## 2. Relationship Overview

### 2.1 One-to-One Relationships

* `Users` -> `TutorProfiles`
  * Each tutor user may have one `TutorProfile`.
  * `TutorProfiles.TutorId` is a foreign key to `Users.UserId`.
  * Relationship represents extended profile details for tutor accounts.

### 2.2 One-to-Many Relationships

* `Users` -> `Bookings` (StudentId)
* `Users` -> `Bookings` (TutorId)
* `Users` -> `Payments` (StudentId)
* `Users` -> `Reviews` (StudentId)
* `Users` -> `Reviews` (TutorId)
* `Users` -> `Courses` (TutorId)
* `Users` -> `Materials` (UploadedBy)
* `Users` -> `Notifications` (UserId)
* `Users` -> `JobPosts` (StudentId)
* `Users` -> `JobApplications` (TutorId)
* `Users` -> `TutorJobPosts` (TutorId)
* `Users` -> `OTPVerifications` (UserId)
* `Courses` -> `Materials` (CourseId)
* `Courses` -> `Bookings` (CourseId)
* `Bookings` -> `Payments` (BookingId)
* `Bookings` -> `Reviews` (BookingId)
* `JobPosts` -> `JobApplications` (JobPostId)

### 2.3 Many-to-Many Relationships

* The current design uses associative tables rather than direct many-to-many relationships.
* `JobApplications` acts as the many-to-many association between `Users` (Tutors) and `JobPosts`.
* If future implementation includes students enrolling in courses, a join table such as `CourseEnrollments` would represent the many-to-many relationship between `Users` and `Courses`.

## 3. Foreign Key Mappings

| Foreign Key | Source Entity | Target Entity | Description |
|---|---|---|---|
| `TutorProfiles.TutorId` | TutorProfiles | Users | Links tutor profile to tutor account. |
| `Bookings.StudentId` | Bookings | Users | Links booking to student. |
| `Bookings.TutorId` | Bookings | Users | Links booking to tutor. |
| `Bookings.CourseId` | Bookings | Courses | Optional association between booking and course. |
| `Payments.BookingId` | Payments | Bookings | Links payment to booking. |
| `Payments.StudentId` | Payments | Users | Links payment to student payer. |
| `Reviews.StudentId` | Reviews | Users | Links review author to student. |
| `Reviews.TutorId` | Reviews | Users | Links reviewed tutor. |
| `Reviews.BookingId` | Reviews | Bookings | Links review to completed booking. |
| `Courses.TutorId` | Courses | Users | Links course to tutor owner. |
| `Materials.CourseId` | Materials | Courses | Links material to course. |
| `Materials.UploadedBy` | Materials | Users | Links material upload to tutor. |
| `Notifications.UserId` | Notifications | Users | Links notification to recipient. |
| `Notifications.RelatedBookingId` | Notifications | Bookings | Optional booking context for notification. |
| `Notifications.RelatedPaymentId` | Notifications | Payments | Optional payment context for notification. |
| `JobPosts.StudentId` | JobPosts | Users | Links job post to student creator. |
| `JobApplications.TutorId` | JobApplications | Users | Links application to tutor. |
| `JobApplications.JobPostId` | JobApplications | JobPosts | Links application to job post. |
| `TutorJobPosts.TutorId` | TutorJobPosts | Users | Links recruitment post to tutor. |
| `OTPVerifications.UserId` | OTPVerifications | Users | Links OTP to user account. |

## 4. Booking Relationships

* `Bookings` references both `Users` as `StudentId` and `TutorId`.
* Each booking belongs to one student and one tutor.
* A booking may optionally link to a `Course`.
* Payments and reviews are child entities of bookings, preserving lifecycle and audit.
* The booking status lifecycle is modeled in the `Bookings.Status` field.

## 5. Payment Relationships

* `Payments` are directly linked to `Bookings` through `BookingId`.
* Each payment belongs to one booking.
* `Payments.StudentId` provides fast access to the paying student and supports payment history queries.
* Booking confirmation depends on successful payment status updates.

## 6. Review Relationships

* `Reviews` connect students, tutors, and completed bookings.
* Each review references `Bookings.BookingId`, ensuring only completed sessions are reviewed.
* The review relationship supports tutor rating aggregation.

## 7. Notification Relationships

* `Notifications` belong to a single `Users` recipient.
* Notifications may optionally reference a `Booking` or `Payment` for contextual details.
* The flexible `RelatedBookingId` and `RelatedPaymentId` relationships allow notifications to be tied to system events.

## 8. Job Post Relationships

* `JobPosts` belong to student users.
* `JobApplications` represent tutor applications to job posts.
* Unique constraints on `JobApplications(TutorId, JobPostId)` prevent duplicate applications.
* Admin approval workflow is implied by `JobPosts.Status`.

## 9. Course & Material Relationships

* `Courses` belong to tutors and represent class offerings.
* `Materials` belong to courses and are uploaded by tutors.
* Course materials are protected by access control logic based on course ownership and enrollment.
* `Bookings.CourseId` allows sessions to be associated with a course when applicable.

## 10. Entity Relationship Explanations

* `Users` is the central entity model. It stores roles, authentication data, and base account information.
* `TutorProfiles` extend `Users` for tutor-specific details, creating a logical one-to-one mapping.
* `Bookings` bridge students and tutors and form the core transactional entity for lessons.
* `Payments` are dependent on `Bookings` and ensure financial transaction traceability.
* `Reviews` enforce a strong relationship with completed bookings to maintain feedback integrity.
* `Notifications` provide system messaging linked to users and related events.
* `JobPosts` and `JobApplications` model the recruitment process for tutor matching.
* `Courses` and `Materials` support content delivery and are scoped to tutor ownership.

## 11. Text-based ERD Structure Example

```
Users
  ├─< TutorProfiles (TutorId)
  ├─< Bookings (StudentId)
  ├─< Bookings (TutorId)
  ├─< Payments (StudentId)
  ├─< Reviews (StudentId)
  ├─< Reviews (TutorId)
  ├─< Courses (TutorId)
  ├─< Materials (UploadedBy)
  ├─< Notifications (UserId)
  ├─< JobPosts (StudentId)
  ├─< JobApplications (TutorId)
  ├─< TutorJobPosts (TutorId)
  └─< OTPVerifications (UserId)

Courses
  └─< Materials (CourseId)
  └─< Bookings (CourseId)

Bookings
  ├─< Payments (BookingId)
  ├─< Reviews (BookingId)
  └─> Users (StudentId, TutorId)

JobPosts
  └─< JobApplications (JobPostId)

Notifications
  ├─> Users (UserId)
  ├─> Bookings (RelatedBookingId)
  └─> Payments (RelatedPaymentId)

JobApplications
  ├─> Users (TutorId)
  └─> JobPosts (JobPostId)
```

## 12. Developer Notes

* The model is designed to minimize duplication while preserving clear ownership of each entity.
* Foreign keys enable easy traversal from users to bookings, payments, reviews, and notifications.
* Booking, payment, and review entities form a closely related transaction chain.
* Job posts and tutor applications are separated to support moderation and business rules.
* Course and material relationships are designed for future extension to enrollment tracking.

This ERD documentation is consistent with the TutorFinder database specification and provides developers with a clear model of entity relationships and constraints.