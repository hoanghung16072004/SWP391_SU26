# TutorFinder REST API Specification

## 1. API Overview

TutorFinder exposes a RESTful API for authentication, tutor discovery, booking, payment, reviews, notifications, chat, job posts, course management, materials, and administration. All API responses use JSON. Protected endpoints require JWT authentication in the `Authorization` header.

### 1.1 Conventions

* Base URL prefix: `/api`
* Content-Type: `application/json`
* Authorization header: `Authorization: Bearer <jwt>`
* Date/time values are ISO 8601 strings.
* Errors return JSON with `code`, `message`, and optional `details`.

## 2. Authentication APIs

### 2.1 Register

| Field | Value |
|---|---|
| Endpoint | `POST /api/auth/register` |
| Description | Register a new user account and initiate OTP verification. |
| Authentication | No |
| Request Headers | `Content-Type: application/json` |
| Request Body | `{ "fullName": "Nguyen Van A", "email": "a@example.com", "password": "P@ssw0rd!", "role": "Student" }` |
| Response Body | `{ "userId": 123, "email": "a@example.com", "status": "PendingVerification" }` |
| Success Response | `201 Created` |
| Error Responses | `400 Bad Request` (validation error), `409 Conflict` (duplicate email) |
| Validation Rules | Email required and unique; password complexity enforced; role must be valid. |

### 2.2 Login

| Field | Value |
|---|---|
| Endpoint | `POST /api/auth/login` |
| Description | Authenticate a user and return a JWT. |
| Authentication | No |
| Request Headers | `Content-Type: application/json` |
| Request Body | `{ "email": "a@example.com", "password": "P@ssw0rd!" }` |
| Response Body | `{ "token": "eyJ...", "expiresAt": "2026-06-01T12:00:00Z", "user": { "userId": 123, "role": "Student" } }` |
| Success Response | `200 OK` |
| Error Responses | `400 Bad Request`, `401 Unauthorized` |
| Validation Rules | Email and password required. |

### 2.3 Forgot Password

| Field | Value |
|---|---|
| Endpoint | `POST /api/auth/forgot-password` |
| Description | Request OTP for password reset. |
| Authentication | No |
| Request Headers | `Content-Type: application/json` |
| Request Body | `{ "email": "a@example.com" }` |
| Response Body | `{ "message": "OTP sent to email." }` |
| Success Response | `200 OK` |
| Error Responses | `400 Bad Request`, `404 Not Found` |
| Validation Rules | Email must be registered. |

### 2.4 Verify OTP

| Field | Value |
|---|---|
| Endpoint | `POST /api/auth/verify-otp` |
| Description | Validate OTP for registration or password reset. |
| Authentication | No |
| Request Headers | `Content-Type: application/json` |
| Request Body | `{ "email": "a@example.com", "otp": "123456", "purpose": "Registration" }` |
| Response Body | `{ "message": "OTP verified." }` |
| Success Response | `200 OK` |
| Error Responses | `400 Bad Request`, `401 Unauthorized` |
| Validation Rules | OTP must be valid, unused, and not expired. |

### 2.5 Change Password

| Field | Value |
|---|---|
| Endpoint | `POST /api/auth/change-password` |
| Description | Change password for authenticated users. |
| Authentication | Yes |
| Request Headers | `Authorization`, `Content-Type: application/json` |
| Request Body | `{ "currentPassword": "oldPass", "newPassword": "NewP@ssw0rd" }` |
| Response Body | `{ "message": "Password updated." }` |
| Success Response | `200 OK` |
| Error Responses | `400 Bad Request`, `401 Unauthorized` |
| Validation Rules | Current password required; new password must meet policy. |

## 3. Tutor Searching APIs

### 3.1 List Tutors

| Field | Value |
|---|---|
| Endpoint | `GET /api/tutors` |
| Description | Retrieve a list of tutors with optional filters. |
| Authentication | No |
| Request Headers | `Accept: application/json` |
| Query Parameters | `q`, `subject`, `location`, `minPrice`, `maxPrice`, `verified`, `rating`, `teachingMethod`, `availableFrom`, `availableTo`, `page`, `pageSize` |
| Request Body | None |
| Response Body | `{ "items": [ { "tutorId": 12, "fullName": "Nguyen Van B", "subjects": ["Math"], "pricePerHour": 250000, "ratingAverage": 4.8, "verificationStatus": "Verified" } ], "total": 42 }` |
| Success Response | `200 OK` |
| Error Responses | `400 Bad Request` |
| Validation Rules | Filter values must be valid; price ranges must be numeric. |

### 3.2 Get Tutor Profile

| Field | Value |
|---|---|
| Endpoint | `GET /api/tutors/{tutorId}` |
| Description | Retrieve detailed tutor information. |
| Authentication | No |
| Request Headers | `Accept: application/json` |
| Path Parameters | `tutorId` |
| Query Parameters | None |
| Request Body | None |
| Response Body | `{ "tutorId": 12, "fullName": "Nguyen Van B", "bio": "Experienced tutor...", "pricePerHour": 250000, "subjects": ["Math"], "ratingAverage": 4.8, "reviewsCount": 12, "verificationStatus": "Verified" }` |
| Success Response | `200 OK` |
| Error Responses | `404 Not Found` |
| Validation Rules | `tutorId` must exist. |

### 3.3 Get Tutor Reviews

| Field | Value |
|---|---|
| Endpoint | `GET /api/tutors/{tutorId}/reviews` |
| Description | Retrieve reviews for a tutor. |
| Authentication | No |
| Request Headers | `Accept: application/json` |
| Path Parameters | `tutorId` |
| Query Parameters | `page`, `pageSize` |
| Request Body | None |
| Response Body | `{ "items": [ { "reviewId": 22, "studentId": 45, "rating": 5, "comment": "Great session." } ], "total": 10 }` |
| Success Response | `200 OK` |
| Error Responses | `404 Not Found` |
| Validation Rules | `tutorId` must exist. |

### 3.4 Favorite a Tutor

| Field | Value |
|---|---|
| Endpoint | `POST /api/tutors/{tutorId}/favorite` |
| Description | Save a tutor as a favorite. |
| Authentication | Yes |
| Request Headers | `Authorization`, `Content-Type: application/json` |
| Path Parameters | `tutorId` |
| Request Body | None |
| Response Body | `{ "message": "Tutor added to favorites." }` |
| Success Response | `200 OK` |
| Error Responses | `400 Bad Request`, `404 Not Found` |
| Validation Rules | Tutor must exist; duplicate favorites should be idempotent. |

## 4. Booking APIs

### 4.1 Create Booking

| Field | Value |
|---|---|
| Endpoint | `POST /api/bookings` |
| Description | Request a new tutoring booking. |
| Authentication | Yes |
| Request Headers | `Authorization`, `Content-Type: application/json` |
| Request Body | `{ "tutorId": 12, "courseId": 5, "scheduleStart": "2026-06-10T14:00:00Z", "scheduleEnd": "2026-06-10T15:00:00Z", "notes": "Need help with exam prep." }` |
| Response Body | `{ "bookingId": 101, "status": "Pending" }` |
| Success Response | `201 Created` |
| Error Responses | `400 Bad Request`, `409 Conflict` |
| Validation Rules | Schedule must be future; no conflict with student or tutor bookings. |

### 4.2 Get Booking

| Field | Value |
|---|---|
| Endpoint | `GET /api/bookings/{bookingId}` |
| Description | Retrieve booking details. |
| Authentication | Yes |
| Request Headers | `Authorization`, `Accept: application/json` |
| Path Parameters | `bookingId` |
| Request Body | None |
| Response Body | `{ "bookingId": 101, "studentId": 34, "tutorId": 12, "status": "Pending", "scheduleStart": "2026-06-10T14:00:00Z", "scheduleEnd": "2026-06-10T15:00:00Z" }` |
| Success Response | `200 OK` |
| Error Responses | `403 Forbidden`, `404 Not Found` |
| Validation Rules | Caller must be student, tutor, or admin associated with booking. |

### 4.3 List Bookings

| Field | Value |
|---|---|
| Endpoint | `GET /api/bookings` |
| Description | Retrieve bookings for the authenticated user. |
| Authentication | Yes |
| Request Headers | `Authorization`, `Accept: application/json` |
| Query Parameters | `role`, `status`, `from`, `to`, `page`, `pageSize` |
| Request Body | None |
| Response Body | `{ "items": [ { "bookingId": 101, "status": "Accepted" } ], "total": 4 }` |
| Success Response | `200 OK` |
| Error Responses | `400 Bad Request` |
| Validation Rules | Query role may be `student` or `tutor`. |

### 4.4 Update Booking Status

| Field | Value |
|---|---|
| Endpoint | `PUT /api/bookings/{bookingId}/status` |
| Description | Accept, reject, complete, or cancel a booking. |
| Authentication | Yes |
| Request Headers | `Authorization`, `Content-Type: application/json` |
| Path Parameters | `bookingId` |
| Request Body | `{ "status": "Accepted" }` |
| Response Body | `{ "bookingId": 101, "status": "Accepted" }` |
| Success Response | `200 OK` |
| Error Responses | `400 Bad Request`, `403 Forbidden`, `409 Conflict` |
| Validation Rules | Status transitions must follow the lifecycle rules. |

### 4.5 Reschedule Booking

| Field | Value |
|---|---|
| Endpoint | `PUT /api/bookings/{bookingId}/reschedule` |
| Description | Propose a new booking time. |
| Authentication | Yes |
| Request Headers | `Authorization`, `Content-Type: application/json` |
| Path Parameters | `bookingId` |
| Request Body | `{ "scheduleStart": "2026-06-11T16:00:00Z", "scheduleEnd": "2026-06-11T17:00:00Z" }` |
| Response Body | `{ "bookingId": 101, "status": "Pending" }` |
| Success Response | `200 OK` |
| Error Responses | `400 Bad Request`, `409 Conflict` |
| Validation Rules | New time slot must be available and in the future. |

### 4.6 Delete Booking

| Field | Value |
|---|---|
| Endpoint | `DELETE /api/bookings/{bookingId}` |
| Description | Cancel a booking. |
| Authentication | Yes |
| Request Headers | `Authorization` |
| Path Parameters | `bookingId` |
| Request Body | None |
| Response Body | `{ "message": "Booking cancelled." }` |
| Success Response | `200 OK` |
| Error Responses | `403 Forbidden`, `404 Not Found` |
| Validation Rules | Only authorized user may cancel based on booking rules. |

## 5. Schedule Management APIs

### 5.1 Get User Schedule

| Field | Value |
|---|---|
| Endpoint | `GET /api/schedules` |
| Description | Retrieve schedule entries for the authenticated user. |
| Authentication | Yes |
| Request Headers | `Authorization`, `Accept: application/json` |
| Query Parameters | `from`, `to`, `role` |
| Request Body | None |
| Response Body | `{ "items": [ { "bookingId": 101, "scheduleStart": "2026-06-10T14:00:00Z", "scheduleEnd": "2026-06-10T15:00:00Z" } ] }` |
| Success Response | `200 OK` |
| Error Responses | `400 Bad Request` |
| Validation Rules | Date range must be valid; role may be student or tutor. |

### 5.2 Get Tutor Availability

| Field | Value |
|---|---|
| Endpoint | `GET /api/tutors/{tutorId}/availability` |
| Description | Check tutor availability in a date range. |
| Authentication | No |
| Request Headers | `Accept: application/json` |
| Path Parameters | `tutorId` |
| Query Parameters | `from`, `to` |
| Request Body | None |
| Response Body | `{ "availableSlots": [ { "start": "2026-06-10T14:00:00Z", "end": "2026-06-10T15:00:00Z" } ] }` |
| Success Response | `200 OK` |
| Error Responses | `400 Bad Request`, `404 Not Found` |
| Validation Rules | Range must be valid and tutor must exist. |

## 6. VNPay Payment APIs

### 6.1 Create Payment Order

| Field | Value |
|---|---|
| Endpoint | `POST /api/payments/create` |
| Description | Create a VNPay payment order for a booking. |
| Authentication | Yes |
| Request Headers | `Authorization`, `Content-Type: application/json` |
| Request Body | `{ "bookingId": 101, "amount": 500000 }` |
| Response Body | `{ "paymentUrl": "https://vnpay.vn/...", "paymentId": 201 }` |
| Success Response | `201 Created` |
| Error Responses | `400 Bad Request`, `403 Forbidden`, `409 Conflict` |
| Validation Rules | Amount must match booking total and be non-negative. |

### 6.2 VNPay Callback

| Field | Value |
|---|---|
| Endpoint | `POST /api/payments/vnpay-callback` |
| Description | Process VNPay async payment notifications. |
| Authentication | No (callback should be protected by signature) |
| Request Headers | `Content-Type: application/x-www-form-urlencoded` |
| Request Body | `vnp_Amount=500000&vnp_BankCode=...&vnp_SecureHash=...` |
| Response Body | `{ "message": "OK" }` |
| Success Response | `200 OK` |
| Error Responses | `400 Bad Request`, `422 Unprocessable Entity` |
| Validation Rules | Checksum must match VNPay payload; transaction status must be validated. |

### 6.3 Get Payment

| Field | Value |
|---|---|
| Endpoint | `GET /api/payments/{paymentId}` |
| Description | Retrieve payment details. |
| Authentication | Yes |
| Request Headers | `Authorization`, `Accept: application/json` |
| Path Parameters | `paymentId` |
| Request Body | None |
| Response Body | `{ "paymentId": 201, "status": "Success", "amount": 500000 }` |
| Success Response | `200 OK` |
| Error Responses | `403 Forbidden`, `404 Not Found` |
| Validation Rules | Caller must be student or admin associated with the payment. |

### 6.4 List User Payments

| Field | Value |
|---|---|
| Endpoint | `GET /api/users/{userId}/payments` |
| Description | List payments for a user. |
| Authentication | Yes |
| Request Headers | `Authorization`, `Accept: application/json` |
| Path Parameters | `userId` |
| Query Parameters | `page`, `pageSize` |
| Request Body | None |
| Response Body | `{ "items": [ { "paymentId": 201, "status": "Success" } ], "total": 3 }` |
| Success Response | `200 OK` |
| Error Responses | `403 Forbidden`, `404 Not Found` |
| Validation Rules | User must be same as authenticated user or admin. |

## 7. Reviews APIs

### 7.1 Submit Review

| Field | Value |
|---|---|
| Endpoint | `POST /api/reviews` |
| Description | Submit a review for a completed booking. |
| Authentication | Yes |
| Request Headers | `Authorization`, `Content-Type: application/json` |
| Request Body | `{ "bookingId": 101, "tutorId": 12, "rating": 5, "comment": "Very helpful." }` |
| Response Body | `{ "reviewId": 301, "rating": 5 }` |
| Success Response | `201 Created` |
| Error Responses | `400 Bad Request`, `403 Forbidden`, `409 Conflict` |
| Validation Rules | Booking must be completed; duplicate reviews are not allowed. |

### 7.2 Get Tutor Reviews

* See `GET /api/tutors/{tutorId}/reviews` in Tutor Searching APIs.

### 7.3 Review Eligibility

| Field | Value |
|---|---|
| Endpoint | `GET /api/bookings/{bookingId}/review-eligibility` |
| Description | Check if the booking is eligible for review. |
| Authentication | Yes |
| Request Headers | `Authorization`, `Accept: application/json` |
| Path Parameters | `bookingId` |
| Request Body | None |
| Response Body | `{ "isEligible": true }` |
| Success Response | `200 OK` |
| Error Responses | `403 Forbidden`, `404 Not Found` |
| Validation Rules | Booking must belong to user and be completed. |

## 8. Notifications APIs

### 8.1 List Notifications

| Field | Value |
|---|---|
| Endpoint | `GET /api/notifications` |
| Description | Retrieve notifications for the authenticated user. |
| Authentication | Yes |
| Request Headers | `Authorization`, `Accept: application/json` |
| Query Parameters | `isRead`, `page`, `pageSize` |
| Request Body | None |
| Response Body | `{ "items": [ { "notificationId": 401, "content": "Booking confirmed." } ], "total": 5 }` |
| Success Response | `200 OK` |
| Error Responses | `401 Unauthorized` |
| Validation Rules | `isRead` must be boolean if provided. |

### 8.2 Mark Notification Read

| Field | Value |
|---|---|
| Endpoint | `PUT /api/notifications/{notificationId}/read` |
| Description | Mark a notification as read. |
| Authentication | Yes |
| Request Headers | `Authorization` |
| Path Parameters | `notificationId` |
| Request Body | None |
| Response Body | `{ "notificationId": 401, "isRead": true }` |
| Success Response | `200 OK` |
| Error Responses | `403 Forbidden`, `404 Not Found` |
| Validation Rules | Notification must belong to authenticated user. |

## 9. Chat APIs

### 9.1 List Conversations

| Field | Value |
|---|---|
| Endpoint | `GET /api/chat/conversations` |
| Description | List chat conversations for authenticated user. |
| Authentication | Yes |
| Request Headers | `Authorization`, `Accept: application/json` |
| Query Parameters | `page`, `pageSize` |
| Request Body | None |
| Response Body | `{ "items": [ { "conversationId": 501, "participantId": 12, "lastMessage": "See you then." } ], "total": 8 }` |
| Success Response | `200 OK` |
| Error Responses | `401 Unauthorized` |
| Validation Rules | User must be authenticated. |

### 9.2 Get Conversation Messages

| Field | Value |
|---|---|
| Endpoint | `GET /api/chat/conversations/{conversationId}/messages` |
| Description | Retrieve messages for a conversation. |
| Authentication | Yes |
| Request Headers | `Authorization`, `Accept: application/json` |
| Path Parameters | `conversationId` |
| Query Parameters | `page`, `pageSize` |
| Request Body | None |
| Response Body | `{ "items": [ { "messageId": 601, "senderId": 34, "content": "Hello" } ], "total": 20 }` |
| Success Response | `200 OK` |
| Error Responses | `403 Forbidden`, `404 Not Found` |
| Validation Rules | User must be part of the conversation. |

### 9.3 Send Chat Message

| Field | Value |
|---|---|
| Endpoint | `POST /api/chat/conversations/{conversationId}/messages` |
| Description | Send a message in an existing chat conversation. |
| Authentication | Yes |
| Request Headers | `Authorization`, `Content-Type: application/json` |
| Path Parameters | `conversationId` |
| Request Body | `{ "content": "I am available at 3 PM." }` |
| Response Body | `{ "messageId": 601, "sentAt": "2026-06-01T09:00:00Z" }` |
| Success Response | `201 Created` |
| Error Responses | `400 Bad Request`, `403 Forbidden` |
| Validation Rules | Content must not be empty and must meet size limits. |

### 9.4 WebSocket Chat

| Field | Value |
|---|---|
| Endpoint | `WS /ws/chat` |
| Description | Realtime chat transport for Students and Tutors. |
| Authentication | Yes (JWT during handshake) |
| Request Headers | `Sec-WebSocket-Protocol: bearer` or `Authorization` |
| Path Parameters | n/a |
| Query Parameters | n/a |
| Request Body | `{ "conversationId": 501, "content": "Hello" }` |
| Response Body | `{ "messageId": 601, "senderId": 34, "content": "Hello" }` |
| Success Response | `101 Switching Protocols` |
| Error Responses | `401 Unauthorized` |
| Validation Rules | Auth token valid; conversation membership required. |

## 10. Job Post APIs

### 10.1 Create Job Post

| Field | Value |
|---|---|
| Endpoint | `POST /api/job-posts` |
| Description | Create a tutor job post. |
| Authentication | Yes |
| Request Headers | `Authorization`, `Content-Type: application/json` |
| Request Body | `{ "subjectCode": "MATH101", "gradeLevel": "10", "learningMethod": "Online", "location": "Hanoi", "status": "Pending" }` |
| Response Body | `{ "jobPostId": 701, "status": "Pending" }` |
| Success Response | `201 Created` |
| Error Responses | `400 Bad Request` |
| Validation Rules | Required fields must be present; status defaults to Pending. |

### 10.2 List Job Posts

| Field | Value |
|---|---|
| Endpoint | `GET /api/job-posts` |
| Description | Retrieve approved job posts or student-owned posts. |
| Authentication | No |
| Request Headers | `Accept: application/json` |
| Query Parameters | `status`, `subjectCode`, `gradeLevel`, `location`, `page`, `pageSize` |
| Request Body | None |
| Response Body | `{ "items": [ { "jobPostId": 701, "subjectCode": "MATH101", "status": "Approved" } ], "total": 15 }` |
| Success Response | `200 OK` |
| Error Responses | `400 Bad Request` |
| Validation Rules | Status filter values must be valid. |

### 10.3 Get Job Post

| Field | Value |
|---|---|
| Endpoint | `GET /api/job-posts/{jobPostId}` |
| Description | Retrieve details of a specific job post. |
| Authentication | No |
| Request Headers | `Accept: application/json` |
| Path Parameters | `jobPostId` |
| Request Body | None |
| Response Body | `{ "jobPostId": 701, "subjectCode": "MATH101", "status": "Approved" }` |
| Success Response | `200 OK` |
| Error Responses | `404 Not Found` |
| Validation Rules | `jobPostId` must exist. |

### 10.4 Update Job Post Status

| Field | Value |
|---|---|
| Endpoint | `PUT /api/admin/job-posts/{jobPostId}/status` |
| Description | Admin approves or rejects a job post. |
| Authentication | Yes (Admin) |
| Request Headers | `Authorization`, `Content-Type: application/json` |
| Path Parameters | `jobPostId` |
| Request Body | `{ "status": "Approved" }` |
| Response Body | `{ "jobPostId": 701, "status": "Approved" }` |
| Success Response | `200 OK` |
| Error Responses | `403 Forbidden`, `404 Not Found` |
| Validation Rules | Status must be Approved or Rejected. |

## 11. Tutor Application APIs

### 11.1 Apply to Job Post

| Field | Value |
|---|---|
| Endpoint | `POST /api/job-posts/{jobPostId}/applications` |
| Description | Tutor applies to a job post. |
| Authentication | Yes |
| Request Headers | `Authorization`, `Content-Type: application/json` |
| Path Parameters | `jobPostId` |
| Request Body | `{ "message": "I have 5 years of experience." }` |
| Response Body | `{ "applicationId": 801, "status": "Pending" }` |
| Success Response | `201 Created` |
| Error Responses | `400 Bad Request`, `409 Conflict` |
| Validation Rules | Tutor may apply only once per job post. |

### 11.2 List Applications for Job Post

| Field | Value |
|---|---|
| Endpoint | `GET /api/job-posts/{jobPostId}/applications` |
| Description | Student views applications to their job post. |
| Authentication | Yes |
| Request Headers | `Authorization`, `Accept: application/json` |
| Path Parameters | `jobPostId` |
| Request Body | None |
| Response Body | `{ "items": [ { "applicationId": 801, "tutorId": 12, "status": "Pending" } ], "total": 3 }` |
| Success Response | `200 OK` |
| Error Responses | `403 Forbidden`, `404 Not Found` |
| Validation Rules | User must own the job post or be an admin. |

## 12. Course Management APIs

### 12.1 Create Course

| Field | Value |
|---|---|
| Endpoint | `POST /api/courses` |
| Description | Tutor creates a new course. |
| Authentication | Yes |
| Request Headers | `Authorization`, `Content-Type: application/json` |
| Request Body | `{ "title": "Math Intensive", "description": "Exam preparation", "price": 350000, "status": "Published" }` |
| Response Body | `{ "courseId": 901, "title": "Math Intensive" }` |
| Success Response | `201 Created` |
| Error Responses | `400 Bad Request` |
| Validation Rules | Title and price are required; price must be positive. |

### 12.2 Get Course

| Field | Value |
|---|---|
| Endpoint | `GET /api/courses/{courseId}` |
| Description | Retrieve course details. |
| Authentication | No |
| Request Headers | `Accept: application/json` |
| Path Parameters | `courseId` |
| Request Body | None |
| Response Body | `{ "courseId": 901, "title": "Math Intensive", "price": 350000 }` |
| Success Response | `200 OK` |
| Error Responses | `404 Not Found` |
| Validation Rules | `courseId` must exist. |

### 12.3 Update Course

| Field | Value |
|---|---|
| Endpoint | `PUT /api/courses/{courseId}` |
| Description | Update course metadata. |
| Authentication | Yes |
| Request Headers | `Authorization`, `Content-Type: application/json` |
| Path Parameters | `courseId` |
| Request Body | `{ "title": "Math Intensive Advanced", "price": 380000 }` |
| Response Body | `{ "courseId": 901, "title": "Math Intensive Advanced" }` |
| Success Response | `200 OK` |
| Error Responses | `403 Forbidden`, `404 Not Found` |
| Validation Rules | Tutor must own the course; price must be positive. |

### 12.4 Delete Course

| Field | Value |
|---|---|
| Endpoint | `DELETE /api/courses/{courseId}` |
| Description | Delete or archive a course. |
| Authentication | Yes |
| Request Headers | `Authorization` |
| Path Parameters | `courseId` |
| Request Body | None |
| Response Body | `{ "message": "Course deleted." }` |
| Success Response | `200 OK` |
| Error Responses | `403 Forbidden`, `404 Not Found` |
| Validation Rules | Tutor must own the course. |

## 13. Material Upload/Download APIs

### 13.1 Upload Material

| Field | Value |
|---|---|
| Endpoint | `POST /api/materials` |
| Description | Upload learning materials for a course. |
| Authentication | Yes |
| Request Headers | `Authorization`, `Content-Type: multipart/form-data` |
| Request Body | `courseId`, `file` |
| Response Body | `{ "materialId": 1001, "fileUrl": "https://..." }` |
| Success Response | `201 Created` |
| Error Responses | `400 Bad Request`, `403 Forbidden` |
| Validation Rules | File must be <= 20MB and valid type; tutor must own course. |

### 13.2 List Course Materials

| Field | Value |
|---|---|
| Endpoint | `GET /api/courses/{courseId}/materials` |
| Description | List materials for a course. |
| Authentication | Yes |
| Request Headers | `Authorization`, `Accept: application/json` |
| Path Parameters | `courseId` |
| Request Body | None |
| Response Body | `{ "items": [ { "materialId": 1001, "fileName": "lesson1.pdf" } ] }` |
| Success Response | `200 OK` |
| Error Responses | `403 Forbidden`, `404 Not Found` |
| Validation Rules | User must be authorized to view materials. |

### 13.3 Download Material

| Field | Value |
|---|---|
| Endpoint | `GET /api/materials/{materialId}/download` |
| Description | Download a learning material file. |
| Authentication | Yes |
| Request Headers | `Authorization` |
| Path Parameters | `materialId` |
| Request Body | None |
| Response Body | Binary file stream or redirect to signed URL |
| Success Response | `200 OK` |
| Error Responses | `403 Forbidden`, `404 Not Found` |
| Validation Rules | User must be enrolled or authorized to access material. |

## 14. Admin Management APIs

### 14.1 List Users

| Field | Value |
|---|---|
| Endpoint | `GET /api/admin/users` |
| Description | Retrieve user accounts for admin management. |
| Authentication | Yes (Admin) |
| Request Headers | `Authorization`, `Accept: application/json` |
| Query Parameters | `role`, `status`, `page`, `pageSize` |
| Request Body | None |
| Response Body | `{ "items": [ { "userId": 12, "email": "b@example.com", "role": "Tutor" } ], "total": 60 }` |
| Success Response | `200 OK` |
| Error Responses | `403 Forbidden` |
| Validation Rules | Role and status filters must be valid. |

### 14.2 Update User Status

| Field | Value |
|---|---|
| Endpoint | `PUT /api/admin/users/{userId}/status` |
| Description | Suspend, reactivate, or update user status. |
| Authentication | Yes (Admin) |
| Request Headers | `Authorization`, `Content-Type: application/json` |
| Path Parameters | `userId` |
| Request Body | `{ "status": "Suspended" }` |
| Response Body | `{ "userId": 12, "status": "Suspended" }` |
| Success Response | `200 OK` |
| Error Responses | `403 Forbidden`, `404 Not Found` |
| Validation Rules | Status must be valid. |

### 14.3 List Verification Requests

| Field | Value |
|---|---|
| Endpoint | `GET /api/admin/verification-requests` |
| Description | Retrieve pending tutor verification requests. |
| Authentication | Yes (Admin) |
| Request Headers | `Authorization`, `Accept: application/json` |
| Query Parameters | `status`, `page`, `pageSize` |
| Request Body | None |
| Response Body | `{ "items": [ { "tutorId": 12, "verificationStatus": "Pending" } ], "total": 8 }` |
| Success Response | `200 OK` |
| Error Responses | `403 Forbidden` |
| Validation Rules | Status filter values must be valid. |

### 14.4 Update Verification Status

| Field | Value |
|---|---|
| Endpoint | `PUT /api/admin/verification-requests/{tutorId}` |
| Description | Approve or reject a tutor verification request. |
| Authentication | Yes (Admin) |
| Request Headers | `Authorization`, `Content-Type: application/json` |
| Path Parameters | `tutorId` |
| Request Body | `{ "verificationStatus": "Verified" }` |
| Response Body | `{ "tutorId": 12, "verificationStatus": "Verified" }` |
| Success Response | `200 OK` |
| Error Responses | `403 Forbidden`, `404 Not Found` |
| Validation Rules | Status must be Verified or Rejected. |

### 14.5 List Pending Job Posts

| Field | Value |
|---|---|
| Endpoint | `GET /api/admin/job-posts` |
| Description | Retrieve job posts pending admin approval. |
| Authentication | Yes (Admin) |
| Request Headers | `Authorization`, `Accept: application/json` |
| Query Parameters | `status`, `page`, `pageSize` |
| Request Body | None |
| Response Body | `{ "items": [ { "jobPostId": 701, "status": "Pending" } ], "total": 4 }` |
| Success Response | `200 OK` |
| Error Responses | `403 Forbidden` |
| Validation Rules | Status filter values must be valid. |

### 14.6 Update Job Post Status

* See `PUT /api/admin/job-posts/{jobPostId}/status` in Job Post APIs.

## 15. Error Response Format

```json
{
  "code": "ValidationError",
  "message": "Email is required.",
  "details": [ { "field": "email", "error": "Required" } ]
}
```

## 16. Status Codes

* `200 OK` – Successful request.
* `201 Created` – Resource created successfully.
* `400 Bad Request` – Validation or malformed request.
* `401 Unauthorized` – Missing or invalid authentication.
* `403 Forbidden` – Insufficient permissions.
* `404 Not Found` – Resource not found.
* `409 Conflict` – Duplicate or conflicting resource state.
* `422 Unprocessable Entity` – Invalid external callback or business validation.
* `500 Internal Server Error` – Unexpected server error.

## 17. Security Notes

* All endpoints must enforce HTTPS.
* JWT tokens are required for protected routes.
* Sensitive actions are restricted by role.
* Input validation and sanitization are required on all endpoints.

---

This API specification reflects the TutorFinder master requirements and follows RESTful design standards without introducing unrelated features.