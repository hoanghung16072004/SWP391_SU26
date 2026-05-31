# Production-Grade Implementation Plan - Admin Dashboard System

We will implement a secure, high-performance, and API-driven **Admin Dashboard** for the **TutorFinder** platform. This plan adopts a production-ready layered architecture, strict domain boundaries, API versioning (`/api/v1`), and responsive, SPA-compliant frontend navigation.

---

## Architecture Blueprint

```mermaid
graph TD
    subgraph Client Layer
        React[React SPA]
    end

    subgraph Security Layer
        Filter[JwtAuthenticationFilter]
        Config[SecurityConfig - RBAC]
    end

    subgraph Presentation Layer - API v1
        AdminCtrl[AdminController]
    end

    subgraph Domain Service Layer
        AdminService[AdminServiceImpl]
        Cache[Spring Cache - Redis/In-Memory]
    end

    subgraph Data Access Layer
        UserRepo[UserRepository]
        TutorRepo[TutorProfileRepository]
        BookingRepo[BookingRepository]
        PayRepo[PaymentRepository]
    end

    subgraph Database
        DB[(SQL Server Transactional DB)]
    end

    React -->|JWT Token| Filter
    Filter --> Config
    Config --> AdminCtrl
    AdminCtrl --> AdminService
    AdminService --> Cache
    AdminService --> UserRepo
    AdminService --> TutorRepo
    AdminService --> BookingRepo
    AdminService --> PayRepo
    UserRepo & TutorRepo & BookingRepo & PayRepo --> DB
```

---

## User Review Required

> [!IMPORTANT]
> **API Versioning Integration:**
> - All new endpoints will be versioned under `/api/v1/admin/*` to allow smooth api migrations in the future.
> - The frontend `axiosClient` will use relative routes that append `/v1` depending on the gateway config or service helper.

> [!TIP]
> **Performance and Caching:**
> - Statistics aggregations (Total Users, Tutors, Bookings, Revenue) can be expensive. We will implement Spring Cache (`@Cacheable(value = "adminStats", key = "'summary'")`) with a 5-minute TTL to protect the transactional database.

---

## Proposed Changes

### Component: Backend (Spring Boot v1 REST APIs)

#### [NEW] [RoleType.java](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/backend/src/main/java/com/tutorfinder/backend/entity/RoleType.java)
Defines a robust type-safe Enum to represent roles:
```java
package com.tutorfinder.backend.entity;

public enum RoleType {
    ADMIN,
    TUTOR,
    STUDENT,
    PARENT
}
```

#### [MODIFY] [User.java](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/backend/src/main/java/com/tutorfinder/backend/entity/User.java)
- Convert `role` field from raw string to Enum mapping:
```java
@Enumerated(EnumType.STRING)
@Column(name = "Role", nullable = false, length = 50)
private RoleType role;
```

#### [NEW] [Booking.java](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/backend/src/main/java/com/tutorfinder/backend/entity/Booking.java)
Defines the `Booking` entity mapping for the `Bookings` table.
- Relationships: `@ManyToOne` to `User` for student and tutor references.

#### [NEW] [TutorProfile.java](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/backend/src/main/java/com/tutorfinder/backend/entity/TutorProfile.java)
Defines the `TutorProfile` entity mapping for the `TutorProfiles` table.
- Relationships: `@OneToOne` to `User` for tutor reference.

#### [NEW] [JobPost.java](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/backend/src/main/java/com/tutorfinder/backend/entity/JobPost.java)
Defines the `JobPost` entity mapping for the `JobPosts` table.

#### [NEW] [Payment.java](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/backend/src/main/java/com/tutorfinder/backend/entity/Payment.java)
Defines the `Payment` entity mapping for the `Payments` table. Required to calculate revenue statistics within the payment domain boundary.

#### [NEW] [BookingRepository.java](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/backend/src/main/java/com/tutorfinder/backend/repository/BookingRepository.java)
Handles Booking data operations.

#### [NEW] [TutorProfileRepository.java](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/backend/src/main/java/com/tutorfinder/backend/repository/TutorProfileRepository.java)
Handles TutorProfile data operations.

#### [NEW] [JobPostRepository.java](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/backend/src/main/java/com/tutorfinder/backend/repository/JobPostRepository.java)
Handles JobPost data operations.

#### [NEW] [PaymentRepository.java](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/backend/src/main/java/com/tutorfinder/backend/repository/PaymentRepository.java)
Handles Payment data operations. Contains queries for revenue calculation:
```java
package com.tutorfinder.backend.repository;

import com.tutorfinder.backend.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

public interface PaymentRepository extends JpaRepository<Payment, Integer> {
    
    @Query("SELECT COALESCE(SUM(p.amount), 0) FROM Payment p WHERE p.status = 'Success'")
    BigDecimal calculateTotalRevenue();

    // Fetches last 6 months revenue for reports using JPQL/Native select
    @Query(value = "SELECT CONVERT(VARCHAR(7), CreatedAt, 120) as month, SUM(Amount) as total " +
                   "FROM Payments WHERE Status = 'Success' " +
                   "GROUP BY CONVERT(VARCHAR(7), CreatedAt, 120) " +
                   "ORDER BY month DESC", nativeQuery = true)
    List<Object[]> getMonthlyRevenueStats();
}
```

#### [NEW] [AdminDtos.java](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/backend/src/main/java/com/tutorfinder/backend/dto/AdminDtos.java)
Strict DTO contracts for presentation separation:
- `AdminStatsResponse`: encapsulates general summaries and a list of `MonthlyRevenueDto`.
- `UserSummaryDto`: represents lists of users.
- `BookingSummaryDto`: represents lists of bookings.
- `TutorVerificationSummaryDto`: represents pending tutor profiles.
- `UpdateStatusRequest` (validated with `@NotBlank` / `@Pattern` constraints).

#### [NEW] [AdminService.java](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/backend/src/main/java/com/tutorfinder/backend/service/AdminService.java)
Interface declaring core admin operations.

#### [NEW] [AdminServiceImpl.java](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/backend/src/main/java/com/tutorfinder/backend/service/AdminServiceImpl.java)
Business implementation of administrative rules. Interacts across isolated repositories.

#### [NEW] [AdminController.java](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/backend/src/main/java/com/tutorfinder/backend/controller/AdminController.java)
Exposes REST endpoints versioned under `/api/v1/admin`:
- `GET /api/v1/admin/stats`
- `GET /api/v1/admin/users`
- `PUT /api/v1/admin/users/{userId}/status`
- `GET /api/v1/admin/bookings`
- `PUT /api/v1/admin/bookings/{bookingId}/status`
- `GET /api/v1/admin/verification-requests`
- `PUT /api/v1/admin/verification-requests/{tutorId}`
- `GET /api/v1/admin/job-posts`
- `PUT /api/v1/admin/job-posts/{jobPostId}/status`

#### [NEW] [DatabaseSeeder.java](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/backend/src/main/java/com/tutorfinder/backend/config/DatabaseSeeder.java)
Seeding helper protected under environment profile boundaries:
```java
@Component
@Profile({"dev", "test"})
public class DatabaseSeeder implements CommandLineRunner { ... }
```

#### [MODIFY] [SecurityConfig.java](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/backend/src/main/java/com/tutorfinder/backend/security/SecurityConfig.java)
Secures the versioned admin endpoints:
```java
.requestMatchers("/api/v1/admin/**").hasRole("ADMIN")
```

---

### Component: Frontend (React UI/UX Features)

#### [NEW] [adminApi.ts](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/frontend/src/services/api/adminApi.ts)
Versioned axios clients using proper endpoint namespaces.

#### [NEW] [UnauthorizedPage.tsx](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/frontend/src/features/auth/UnauthorizedPage.tsx)
Premium, accessible glassmorphic error page (`/403` or `/unauthorized`).

#### [MODIFY] [LoginPage.tsx](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/frontend/src/features/auth/LoginPage.tsx)
- Unified exact role comparison matching backend enum: `user.role === 'Admin'`.
- Clean redirect to `/admin/dashboard`.

#### [MODIFY] [ProtectedRoute.tsx](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/frontend/src/routes/ProtectedRoute.tsx)
- Redirect unauthorized users to `/unauthorized` (or `/403`) page.

#### [MODIFY] [RoleRoute.tsx](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/frontend/src/routes/RoleRoute.tsx)
- Safely route forbidden requests to the `/unauthorized` page.

#### [MODIFY] [AppRoutes.tsx](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/frontend/src/routes/AppRoutes.tsx)
- Bind `/unauthorized` to the corresponding page.
- Map versioned `/admin/dashboard`, `/admin/users`, `/admin/tutors`, `/admin/bookings`, `/admin/settings`.

#### [MODIFY] [AdminLayout.tsx](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/frontend/src/layout/AdminLayout.tsx)
- Replace all raw `a` tags with react-router-dom `<Link>` or `<NavLink>` to prevent full page reloads.
- Responsive, collapsible sidebar design.

#### [MODIFY] [AdminDashboardPage.tsx](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/frontend/src/features/admin/AdminDashboardPage.tsx)
- Render summary metrics.
- Display lightweight, responsive, custom SVG Area Chart for monthly stats without adding heavy libraries.

#### [MODIFY] [UserManagementPage.tsx](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/frontend/src/features/admin/UserManagementPage.tsx)
- Manage user profiles and edit state transitions.

#### [NEW] [TutorManagementPage.tsx](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/frontend/src/features/admin/TutorManagementPage.tsx)
- Manage tutor details and verification states.

#### [MODIFY] [BookingManagementPage.tsx](file:///c:/Users/hoang/AndroidStudioProjects/SWP391_SU26/frontend/src/features/admin/BookingManagementPage.tsx)
- Overview bookings and manage status adjustments.

---

## Verification Plan

### Automated Tests
1. **Compilation Check:** Propose `mvn clean compile` in the backend.
2. **Access Control Verification:** 
   - Verify that requests to `/api/v1/admin/stats` fail with `401 Unauthorized` when no token is present.
   - Verify that requests fail with `403 Forbidden` when using a Student/Tutor token.
   - Verify that requests succeed with `200 OK` when using an Admin token.

### Manual Verification
1. **Login Flow:** Enter `admin@tutorfinder.com` / `Admin@123` -> verify redirection directly to `/admin/dashboard`.
2. **State Guard:** Try accessing `/admin/dashboard` while logged out or as student -> verify instant redirection to `/unauthorized`.
3. **Sidebar State:** Check if clicking links does not trigger full-page DOM reloads (single-page behavior preserved).
