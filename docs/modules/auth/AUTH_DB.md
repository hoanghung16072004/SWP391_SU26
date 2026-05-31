# Authentication Module Database Specification

This document outlines the database schema and relevant entities for the Authentication Module, extracted strictly from `docs/05_DATABASE_SPEC.md`, `docs/11_ERD.md`, and informed by `AI_CONTEXT.md` and `AUTH_SPEC.md`. It focuses on user accounts, roles, password storage, and OTP verification records.

## 1. Database Overview

The Authentication Module relies on the `Users` table for core account information and the `OTPVerifications` table for managing one-time passwords used in registration and password reset flows. It integrates with existing user and role management strategies within the TutorFinder system.

## 2. Tables

### 2.1 Users Table

**Purpose:** Stores core user accounts, including authentication credentials and role assignments. This table is central to all user-related functionalities, including authentication and authorization.

| Column | Data Type | PK | FK | Nullable | Constraints | Description |
|---|---|:---:|:---:|:---:|---|---|
| `UserId` | INT | YES | NO | NO | `IDENTITY(1,1)` | Primary key for users |
| `FullName` | NVARCHAR(200) | NO | NO | NO | | User\"s full display name |
| `Email` | NVARCHAR(256) | NO | NO | NO | `UNIQUE` | Login and contact email; must be unique |
| `PasswordHash` | NVARCHAR(512) | NO | NO | NO | | BCrypt-hashed password |
| `Role` | NVARCHAR(50) | NO | NO | NO | | User role (e.g., \"Guest\", \"User\", \"Student\", \"Tutor\", \"Admin\") |
| `AvatarUrl` | NVARCHAR(512) | NO | NO | YES | | Optional URL to user\"s profile image |
| `Status` | NVARCHAR(50) | NO | NO | NO | | Account status (e.g., \"Active\", \"Inactive\", \"Suspended\", \"PendingVerification\") |
| `CreatedAt` | DATETIME2(7) | NO | NO | NO | `DEFAULT SYSUTCDATETIME()` | Record creation timestamp |
| `UpdatedAt` | DATETIME2(7) | NO | NO | YES | | Last update timestamp |

**Key Authentication-Related Fields:**
*   `Email`: Essential for user login and uniquely identifies each account (enforced by `UNIQUE` constraint).
*   `PasswordHash`: Stores the secure BCrypt hash of the user\"s password, never the plain-text password.
*   `Role`: Determines the user\"s permissions and access level within the system, crucial for Role Authorization.
*   `Status`: Controls user access (e.g., `PendingVerification` blocks login until OTP is verified; `Suspended` blocks all access).

**Indexes:**
*   `IX_Users_Email`: Unique index on `Email` for fast lookups during login and registration (duplicate email checks).
*   `IX_Users_Role_Status`: Index on `Role` and `Status` to efficiently query users by their role and account status (e.g., active tutors, pending verification accounts).

### 2.2 OTPVerifications Table

**Purpose:** Stores one-time passwords generated for user registration (email verification) and password reset processes. Ensures that OTPs are time-limited and single-use for security.

| Column | Data Type | PK | FK | Nullable | Constraints | Description |
|---|---|:---:|:---:|:---:|---|---|
| `VerificationId` | INT | YES | NO | NO | `IDENTITY(1,1)` | Primary key for OTP verifications |
| `UserId` | INT | NO | YES | NO | `REFERENCES Users(UserId) ON DELETE CASCADE` | User associated with the OTP |
| `Code` | NVARCHAR(20) | NO | NO | NO | | OTP code value (e.g., 6-digit number) |
| `Purpose` | NVARCHAR(50) | NO | NO | NO | | Purpose of the OTP (e.g., \"Registration\", \"PasswordReset\") |
| `IsUsed` | BIT | NO | NO | NO | `DEFAULT 0` | Flag to indicate if the OTP has been used (single-use constraint) |
| `ExpiresAt` | DATETIME2(7) | NO | NO | NO | | Expiration timestamp for the OTP |
| `CreatedAt` | DATETIME2(7) | NO | NO | NO | `DEFAULT SYSUTCDATETIME()` | Issue timestamp |

**Key Authentication-Related Fields:**
*   `UserId`: Foreign key linking the OTP to a specific user account.
*   `Code`: The actual OTP value to be verified.
*   `Purpose`: Distinguishes between different uses of OTPs, preventing an OTP for registration from being used for password reset.
*   `IsUsed`: Critical flag for enforcing single-use OTPs.
*   `ExpiresAt`: Enforces time-limited validity of OTPs, automatically expiring them after a set duration.

**Indexes:**
*   `IX_OTPVerifications_UserId_Purpose`: Supports efficient lookup of active OTPs for a given user and purpose.
*   `IX_OTPVerifications_ExpiresAt`: Aids in cleanup of expired OTPs.

### 2.3 Roles Table (Conceptual / Implicit)

**Purpose:** While the existing ERD does not define a separate `Roles` table, the `Users.Role` column (`NVARCHAR(50)`) implicitly serves this purpose by storing predefined role strings (e.g., "Student", "Tutor", "Admin"). This design simplifies the schema by embedding roles directly into the `Users` table.

**Relationship Mapping:** The `Users.Role` column directly maps to the roles defined in the `docs/12_ROLE_PERMISSION_MATRIX.md` for authorization decisions.

### 2.4 Refresh Tokens Table (Not explicitly defined in existing documentation)

**Purpose:** The existing `docs/09_API_SPEC.md` and `AI_CONTEXT.md` imply JWT authentication, which often includes a refresh token mechanism for extended sessions without frequent re-login. However, `docs/05_DATABASE_SPEC.md` and `docs/11_ERD.md` do *not* explicitly define a `RefreshTokens` table. Adhering strictly to documentation, this table is **not included** in the physical database design based on current specs.

If a refresh token mechanism were to be implemented, a `RefreshTokens` table would typically include:
*   `TokenId` (PK)
*   `UserId` (FK to Users.UserId)
*   `Token` (Hashed refresh token value)
*   `ExpiresAt` (Expiration timestamp)
*   `IssuedAt`
*   `IsRevoked` (Flag for server-side revocation)

## 3. Authentication Relationships

*   **`Users` (One) to `OTPVerifications` (Many):**
    *   `OTPVerifications.UserId` is a foreign key referencing `Users.UserId`.
    *   `ON DELETE CASCADE` is set, meaning if a user account is deleted, all associated OTP verification records for that user are also deleted.
    *   This relationship ensures that OTPs are always tied to a valid user and supports cleanup.

*   **`Users.Role` (Embedded):** The `Role` column within the `Users` table defines the role of each user. This is an embedded relationship that directly influences authorization logic without requiring a separate join table.

## 4. Authentication Database Rules

### 4.1 Password Storage Rules
*   **Hashing (NFR-1):** Passwords must always be stored as BCrypt hashes in the `Users.PasswordHash` column. Plain-text passwords are never stored.
*   **Salting:** BCrypt inherently handles salting, ensuring unique hashes for identical passwords.
*   **Length:** `PasswordHash` column size (`NVARCHAR(512)`) must accommodate the length of BCrypt hashes.

### 4.2 OTP Expiration and Usage Rules
*   **Time-Limited (VR-3):** OTPs stored in `OTPVerifications.ExpiresAt` must have a short, enforced expiration window (e.g., 5 minutes from `CreatedAt`).
*   **Single-Use (VR-3):** The `OTPVerifications.IsUsed` flag ensures that each OTP can only be successfully verified once.
*   **Purpose-Specific:** `OTPVerifications.Purpose` ensures that an OTP issued for one flow (e.g., Registration) cannot be used for another (e.g., Password Reset).

### 4.3 Token Storage Rules (JWT)
*   **Stateless JWT:** JWTs themselves are stateless on the server-side, meaning the database does not store JWT access tokens.
*   **Client-Side Storage:** JWT access tokens are primarily stored securely on the client-side.
*   **Refresh Token (If Implemented):** If a refresh token mechanism were to be added, refresh tokens (or their hashes) would be stored in a dedicated `RefreshTokens` table with expiration and revocation capabilities.

### 4.4 Role Mapping Rules
*   **`Users.Role` as Source of Truth:** The `Role` column in the `Users` table is the authoritative source for a user\"s role within the system.
*   **Authorization Logic:** Application logic uses this `Role` in conjunction with `docs/12_ROLE_PERMISSION_MATRIX.md` to enforce access control on various features and API endpoints.
*   **Valid Roles:** The `Role` column should be constrained (e.g., via application logic or a `CHECK` constraint) to only allow predefined valid role values (`Guest`, `User`, `Student`, `Tutor`, `Admin`).

### 4.5 Audit Fields
*   `CreatedAt`: Records the timestamp when a user account or OTP record was created.
*   `UpdatedAt`: Records the last time a user account was modified.
*   These fields are essential for security auditing and compliance.

---

This `AUTH_DB.md` document provides a comprehensive, production-level specification for the Authentication Module database components, strictly adhering to the existing ERD and database specification documents, and focusing solely on authentication-related entities and rules.
