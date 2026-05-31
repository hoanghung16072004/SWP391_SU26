# TutorFinder Screen Details Specification

This document defines screen-level specifications for key TutorFinder UI pages. Each screen includes actors, inputs, actions, validations, navigation flows, messages, and related APIs and database tables.

## 1. Login

| Field | Details |
|---|---|
| Screen Name | Login |
| Purpose | Authenticate existing users and start a session. |
| Actors | Guest, User |
| Input Fields | Email, Password |
| Buttons | Login, Forgot Password, Register |
| Validation Rules | Required email and password; valid email format; password non-empty. |
| UI Behaviors | Shows password hide/show toggle; disables Login when fields invalid; displays loading state during auth. |
| Navigation Flow | From Landing/Guest screens -> Login. On success -> Dashboard or Home. Forgot Password -> ForgotPassword. Register -> Register. |
| Error Messages | "Invalid email or password." "Account is not verified." "Too many login attempts. Please try again later." |
| Success Messages | None inline; redirect on success. |
| Related APIs | POST /api/auth/login |
| Related Database Tables | Users |

## 2. Register

| Field | Details |
|---|---|
| Screen Name | Register |
| Purpose | Create a new TutorFinder account and initiate OTP verification. |
| Actors | Guest |
| Input Fields | Full Name, Email, Password, Confirm Password, Role selector (Student/Parent/Tutor) |
| Buttons | Register, Login |
| Validation Rules | Required fields; valid email; password strength; password match; unique email checked server-side. |
| UI Behaviors | Validates fields on blur and submit; shows password strength hint; disables register until valid; after submit, navigate to OTPVerification. |
| Navigation Flow | From Login/Guest screens -> Register. On success -> OTPVerification. Existing user -> Login. |
| Error Messages | "Email already exists." "Passwords do not match." "Password must be at least 8 characters." |
| Success Messages | "Registration successful. Please verify your email." |
| Related APIs | POST /api/auth/register, POST /api/auth/verify-otp |
| Related Database Tables | Users, OTPVerifications |

## 3. TutorList

| Field | Details |
|---|---|
| Screen Name | TutorList |
| Purpose | Display searchable and filterable tutor listings. |
| Actors | Guest, Student, Parent, Tutor, Admin |
| Input Fields | Search keyword, Subject filter, Price range, Availability dates, Verification toggle, Rating filter, Teaching method, Location |
| Buttons | Search, Clear filters, View profile, Favorite, AdvancedSearch |
| Validation Rules | Filter values must be in supported ranges; date range must be valid; price min/max numeric. |
| UI Behaviors | Updates results on search or filter submit; supports pagination; provides empty state when no tutors match. |
| Navigation Flow | From home or search -> TutorList; select tutor -> TutorProfile; favorite persists for authenticated students. |
| Error Messages | "No tutors found." "Invalid date range." |
| Success Messages | "Tutor added to favorites." |
| Related APIs | GET /api/tutors, POST /api/tutors/{tutorId}/favorite |
| Related Database Tables | Users, TutorProfiles, Reviews, Courses |

## 4. TutorProfile

| Field | Details |
|---|---|
| Screen Name | TutorProfile |
| Purpose | Show detailed tutor information, reviews, courses, and booking options. |
| Actors | Guest, Student, Parent, Tutor, Admin |
| Input Fields | Message field for contact, booking schedule picker, review entry form (for eligible users) |
| Buttons | Book Now, Save Favorite, Send Message, Submit Review, View Course, Apply Job |
| Validation Rules | Booking slot required; reviews require rating and comment; review eligibility must be verified by backend. |
| UI Behaviors | Displays verification badge; shows availability calendar; expands course list; enables review form only after completed lessons. |
| Navigation Flow | From TutorList -> TutorProfile; Book Now -> Booking; View Course -> CourseDetail; Favorite returns to list. |
| Error Messages | "Unable to load tutor profile." "Booking conflict detected." "Review not allowed until lesson completes." |
| Success Messages | "Booking request submitted." "Tutor favorited." "Review submitted." |
| Related APIs | GET /api/tutors/{tutorId}, GET /api/tutors/{tutorId}/reviews, POST /api/bookings, POST /api/tutors/{tutorId}/favorite, POST /api/reviews |
| Related Database Tables | Users, TutorProfiles, Reviews, Courses, Bookings |

## 5. Booking

| Field | Details |
|---|---|
| Screen Name | Booking |
| Purpose | Create and manage tutoring session requests. |
| Actors | Student, Parent, Tutor, Admin |
| Input Fields | Tutor selection, Course selection, Schedule start, Schedule end, Notes |
| Buttons | Submit Booking, Cancel, Reschedule, Confirm, Reject |
| Validation Rules | Schedule times must be future and within tutor availability; notes optional; course selection optional but validated. |
| UI Behaviors | Shows scheduling calendar; indicates conflicting times; updates booking status in real time. |
| Navigation Flow | From TutorProfile -> Booking; on submit -> BookingConfirmation or Payment if payment required; booking details available in Schedule screen. |
| Error Messages | "Selected slot is unavailable." "Booking conflict with existing schedule." "Booking could not be created." |
| Success Messages | "Booking request sent." "Booking confirmed." |
| Related APIs | POST /api/bookings, GET /api/bookings/{bookingId}, PUT /api/bookings/{bookingId}/status, PUT /api/bookings/{bookingId}/reschedule, DELETE /api/bookings/{bookingId} |
| Related Database Tables | Bookings, Users, Courses, Notifications, Payments |

## 6. Payment

| Field | Details |
|---|---|
| Screen Name | Payment |
| Purpose | Process VNPay payments for bookings. |
| Actors | Student, Parent, Tutor, Admin |
| Input Fields | Payment amount, Payment method (VNPay) |
| Buttons | Pay Now, Retry Payment |
| Validation Rules | Amount must match booking amount; payment action allowed only for pending unpaid bookings. |
| UI Behaviors | Redirects to VNPay flow; displays processing spinner; shows success/failure status after callback. |
| Navigation Flow | From Booking -> Payment; on success -> PaymentHistory or Booking detail; on failure -> Payment retry. |
| Error Messages | "Payment failed." "Payment verification failed." |
| Success Messages | "Payment completed." |
| Related APIs | POST /api/payments/create, POST /api/payments/vnpay-callback, GET /api/payments/{paymentId}, GET /api/users/{userId}/payments |
| Related Database Tables | Payments, Bookings, Users |

## 7. Chat

| Field | Details |
|---|---|
| Screen Name | Chat |
| Purpose | Enable realtime messaging between Students and Tutors. |
| Actors | Student, Tutor |
| Input Fields | Message text input |
| Buttons | Send, Attach (optional) |
| Validation Rules | Message content required; size limits enforced; user must be in the conversation. |
| UI Behaviors | Displays sent and received messages in chronological order; shows online/offline status; notifies of new messages. |
| Navigation Flow | From TutorProfile or Schedule -> Chat; chat conversations accessible via Notification or Chat list. |
| Error Messages | "Message send failed." "Chat connection lost." |
| Success Messages | "Message sent." |
| Related APIs | WS /ws/chat, GET /api/chat/conversations, GET /api/chat/conversations/{conversationId}/messages, POST /api/chat/conversations/{conversationId}/messages |
| Related Database Tables | Users, Notifications, Bookings (optional) |

## 8. Dashboard

| Field | Details |
|---|---|
| Screen Name | Dashboard |
| Purpose | Provide an overview of current bookings, notifications, and activity for Tutors and Admins. |
| Actors | Tutor, Admin |
| Input Fields | Filter controls, date selectors |
| Buttons | View Details, Approve, Reject, Sync Calendar, Manage Users |
| Validation Rules | Date filters must be valid; action buttons are enabled only for permitted roles and valid states. |
| UI Behaviors | Displays widgets for pending bookings, verification tasks, notifications, and analytics; updates on refresh. |
| Navigation Flow | From authenticated home -> Dashboard; actions navigate to request details, verification pages, or schedule screens. |
| Error Messages | "Unable to load dashboard." |
| Success Messages | "Action completed." |
| Related APIs | GET /api/bookings, GET /api/notifications, GET /api/admin/verification-requests, GET /api/users |
| Related Database Tables | Bookings, Notifications, Users, TutorProfiles, OTPVerifications |

## 9. CourseManagement

| Field | Details |
|---|---|
| Screen Name | CourseManagement |
| Purpose | Allow Tutors to create and manage courses and associated materials. |
| Actors | Tutor |
| Input Fields | Course title, description, price, status, upload file controls |
| Buttons | Create Course, Edit Course, Delete Course, Upload Material, View Material |
| Validation Rules | Title and price required; price must be positive; uploaded file size ≤ 20MB. |
| UI Behaviors | Lists tutor courses; shows course details and material upload forms; allows edit and delete actions. |
| Navigation Flow | From Tutor dashboard -> CourseManagement; opens CourseDetail or material upload flows. |
| Error Messages | "Course update failed." "Material upload failed." |
| Success Messages | "Course saved." "Material uploaded." |
| Related APIs | POST /api/courses, PUT /api/courses/{courseId}, DELETE /api/courses/{courseId}, POST /api/materials, GET /api/courses/{courseId}/materials |
| Related Database Tables | Courses, Materials, Users |

## 10. JobBoard

| Field | Details |
|---|---|
| Screen Name | JobBoard |
| Purpose | Display available tutor job posts and allow Tutors to apply. |
| Actors | Student, Tutor, Admin |
| Input Fields | Job filters (subject, grade, location, status) |
| Buttons | Apply, View Details, Create Job Post |
| Validation Rules | Filter values validated; applications require active tutor role and no duplicate application. |
| UI Behaviors | Shows approved job posts; indicates application status; allows job post creation for students. |
| Navigation Flow | From main navigation -> JobBoard; select post -> JobDetail; apply -> application confirmation. |
| Error Messages | "Application already submitted." "Job post not available." |
| Success Messages | "Application submitted." |
| Related APIs | GET /api/job-posts, GET /api/job-posts/{jobPostId}, POST /api/job-posts/{jobPostId}/applications, POST /api/job-posts |
| Related Database Tables | JobPosts, JobApplications, Users |

## 11. Admin Screens

| Field | Details |
|---|---|
| Screen Name | Admin Screens (UserManagement, AdminVerifyDashboard, AdminJobApproval, BookingManagement) |
| Purpose | Support administrative oversight, moderation, verification, and booking control. |
| Actors | Admin |
| Input Fields | User filters, status selectors, search fields, approval toggles |
| Buttons | Approve, Reject, Suspend, Activate, Cancel Booking, Update Status |
| Validation Rules | Actions require selected record; role-based access enforced; status values must be valid. |
| UI Behaviors | Display tables of users, verifications, pending job posts, and bookings; allow batch or single actions; provide confirmation dialogs. |
| Navigation Flow | From Admin dashboard -> specific admin screens; select items to view details or edit. |
| Error Messages | "Action not permitted." "Failed to update record." |
| Success Messages | "User status updated." "Job post approved." |
| Related APIs | GET /api/admin/users, PUT /api/admin/users/{userId}/status, GET /api/admin/verification-requests, PUT /api/admin/verification-requests/{tutorId}, GET /api/admin/job-posts, PUT /api/admin/job-posts/{jobPostId}/status, GET /api/bookings, PUT /api/bookings/{bookingId}/status |
| Related Database Tables | Users, OTPVerifications, TutorProfiles, JobPosts, Bookings, Notifications |

## 12. Developer Notes

* Screen specifications are based strictly on the provided TutorFinder master specification.
* Input validations assume both client-side feedback and server-side enforcement.
* Related APIs are mapped to each screen's primary interactions.
* Screens are developer-focused and suitable for UI implementation and integration planning.

## 13. Authentication Screen Design

### Design Principles
- Màu sắc chủ đạo: đối xứng đen trắng theo `DESIGN.md`.
- Nút chính sử dụng `button-primary` đen (`#000000`) với chữ trắng.
- Nút phụ sử dụng `button-secondary` trắng trên nền trắng với đường viền nhẹ hoặc không cần đường viền.
- Mọi trường nhập liệu sử dụng `text-input` hoặc `text-input-on-soft` với nền xám nhạt và bo góc 8px.
- Card chứa form sử dụng `card-elevated` với bo góc 16px và khoảng cách 24px.
- Tiêu đề sử dụng font `UberMove` hoặc tương đương, kích thước `display-md` / `display-lg` theo ngữ cảnh.
- Văn bản mô tả và lỗi sử dụng `UberMoveText` / `body-md`, màu chữ đen hoặc xám.

### 13.1 Login Screen

#### Layout
- Trang đăng nhập đặt form trong một card trắng `card-elevated` ở giữa màn hình.
- Bố cục: tiêu đề lớn + mô tả ngắn + form + liên kết điều hướng.
- Trên mobile, card chiếm 100% chiều ngang với padding 24px; trên desktop, card giới hạn rộng 420px và căn giữa.

#### Thành phần
- Tiêu đề: `Đăng nhập vào TutorFinder` (typography.display-md).
- Phụ đề: `Mở khóa lịch học, tìm gia sư và quản lý đặt lịch của bạn.` (typography.body-lg).
- Trường nhập:
  - Email (placeholder: `name@example.com`)
  - Mật khẩu (toggle ẩn/hiện)
- Checkbox `Ghi nhớ đăng nhập` nếu cần.
- Nút chính: `Đăng nhập` (button-primary).
- Liên kết phụ: `Quên mật khẩu?` và `Chưa có tài khoản? Đăng ký ngay`.

#### Hành vi
- Bật/tắt nút `Đăng nhập` khi trường hợp lệ.
- Hiển thị lỗi trong dòng ngay bên dưới trường nếu email không hợp lệ hoặc mật khẩu trống.
- Nếu đăng nhập thất bại, hiển thị alert nhỏ màu đen trên nền trắng với nội dung lỗi.
- Sau thành công chuyển về trang Dashboard hoặc trang trước khi đăng nhập.

#### Thông báo lỗi mẫu
- `Email không hợp lệ.`
- `Vui lòng nhập mật khẩu.`
- `Email hoặc mật khẩu không đúng.`
- `Tài khoản chưa được xác thực.`

#### API liên quan
- POST `/api/auth/login`

### 13.2 Register Screen

#### Layout
- Form đăng ký cũng đặt trong card trắng `card-elevated`, nối tiếp phong cách đăng nhập.
- Bố cục tương tự: tiêu đề, mô tả, trường đăng ký, nút, liên kết về đăng nhập.

#### Thành phần
- Tiêu đề: `Tạo tài khoản TutorFinder` (typography.display-md).
- Phụ đề: `Bắt đầu tìm gia sư, đặt lịch và quản lý học tập của bạn.`
- Trường nhập:
  - Họ và tên
  - Email
  - Mật khẩu
  - Xác nhận mật khẩu
  - Vai trò: `Học sinh/Phụ huynh` hoặc `Gia sư` (button-tab-translucent hoặc selector pill)
- Nút chính: `Đăng ký` (button-primary).
- Liên kết: `Đã có tài khoản? Đăng nhập`.

#### Hành vi
- Kiểm tra tính hợp lệ theo thời gian thực: email, độ mạnh mật khẩu, đối chiếu mật khẩu.
- Khoanh vùng lỗi ngay dưới trường.
- Hiển thị chỉ dẫn mật khẩu mạnh: tối thiểu 8 ký tự, chữ hoa, chữ số, ký tự đặc biệt.
- Sau đăng ký thành công, chuyển sang màn hình `OTP Verification` để xác nhận email.

#### Thông báo lỗi mẫu
- `Email đã tồn tại.`
- `Mật khẩu và xác nhận mật khẩu không khớp.`
- `Mật khẩu phải có ít nhất 8 ký tự.`
- `Vui lòng chọn vai trò.`

#### API liên quan
- POST `/api/auth/register`
- POST `/api/auth/verify-otp`

### 13.3 Forgot Password Screen

#### Layout
- Một card trắng `card-elevated` với tiêu đề, mô tả ngắn, trường email và nút hành động.
- Form này đơn giản, trọng tâm là tái thiết lập mật khẩu bằng OTP.

#### Thành phần
- Tiêu đề: `Quên mật khẩu` (typography.display-md).
- Phụ đề: `Nhập email để nhận mã OTP đặt lại mật khẩu.` (typography.body-lg).
- Trường nhập:
  - Email
- Nút chính: `Gửi mã OTP` (button-primary).
- Liên kết: `Quay lại Đăng nhập`.

#### Hành vi
- Kiểm tra email hợp lệ trước khi bật nút.
- Khi gửi, hiển thị trạng thái loading.
- Nếu thành công, chuyển đến màn hình OTP xác thực hoặc trang đặt mật khẩu mới.
- Nếu email không tìm thấy, hiển thị lỗi rõ ràng nhưng không tiết lộ liệu email có tồn tại hay không.

#### Thông báo lỗi mẫu
- `Email không hợp lệ.`
- `Không thể gửi mã OTP. Vui lòng thử lại sau.`
- `Email chưa được đăng ký.`

#### API liên quan
- POST `/api/auth/forgot-password`
- POST `/api/auth/reset-password`

### 13.4 Giao diện và tương tác chung

#### Bố cục kiểu Uber-inspired
- Nền trang toàn bộ là trắng `{colors.canvas}`.
- Card form là trắng với bo 16px và đổ bóng nhẹ khi cần cảm giác nổi.
- Nút chính `button-primary` toàn đen, chữ trắng, bán kính 999px.
- Trường input có nền `canvas-soft` và padding 16px.
- Liên kết phụ dùng màu đen hoặc màu link mặc định `#0000ee` cho trạng thái nhấn.

#### Responsive
- Mobile: form chiếm 100% chiều ngang, cách lề 16–20px.
- Tablet/Desktop: card cố định rộng 420px, căn giữa màn hình.
- Khoảng cách: mỗi phần cách nhau 16–24px.

#### Truy cập và trải nghiệm
- Sử dụng câu chữ tiếng Việt nhẹ nhàng, rõ ràng.
- Không dùng quá nhiều màu sắc; chỉ một accent đen cho CTA và một accent xanh link cho liên kết in-line.
- Kiểm soát trạng thái loading, disabled, và lỗi hiển thị rõ trong card.

### 13.5 Sơ đồ điều hướng xác thực

- Guest -> Login
- Guest -> Register
- Login -> Forgot Password
- Register -> OTP Verification
- Forgot Password -> OTP Verification / Reset Password
- Thành công xác thực -> Dashboard / Trang chủ đã đăng nhập

### 13.6 Ghi chú kỹ thuật

- Form đăng nhập/đăng ký/quên mật khẩu cần tuân thủ validation phía client và server.
- Tất cả endpoint xác thực cần chạy qua HTTPS.
- Nút CTA dùng cùng một kiểu `button-primary` để đảm bảo nhận diện thương hiệu.
- Hình ảnh minh họa 4:3 có thể được đặt cạnh card trên desktop nếu muốn tăng tính editorial nhưng không bắt buộc cho các trang xác thực.