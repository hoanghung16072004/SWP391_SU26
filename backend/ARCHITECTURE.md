**Overview**
- **Goal**: Provide a production-ready Spring Boot backend foundation following Clean Architecture and Controller-Service-Repository patterns. Aligned with project docs (docs/05_DATABASE_SPEC.md).

**Folder & Package Structure**
- backend/
  - src/main/java/com/tutorfinder/backend/
    - config: framework and OpenAPI configuration (`OpenApiConfig`, other configs)
    - controller: REST controllers (API layer)
    - service: service interfaces and implementations (business/use-case layer)
    - repository: Spring Data JPA repositories (persistence layer)
    - dto: request/response DTOs and validation annotations
    - entity: JPA entities mapped to DB schema
    - security: JWT utilities, filters, and Spring Security configuration
    - exception: application exceptions and global handler
    - util: Response wrapper and small helpers
  - src/main/resources/
    - db/migration: Flyway migration SQL files
    - application.yml: environment configuration

**Architecture Explanation**
- Uses layered Clean Architecture:
  - Controller layer: translate HTTP requests to DTOs and call service port interfaces.
  - Service layer: implement use cases and orchestrate domain interactions (no framework details).
  - Repository layer: Spring Data interfaces; map domain persistence without leaking persistence details upward.
- DTO pattern: Controllers accept/return DTOs mapped via simple mappers (or MapStruct later). No entities leaked from controllers.
- Entities: JPA-annotated domain objects reflect `docs/05_DATABASE_SPEC.md` design.
- Database migrations: Flyway-managed SQL under `resources/db/migration`.

**Security Structure**
- JWT-based stateless authentication using `JwtUtils` and `JwtAuthenticationFilter`.
- `SecurityConfig` configures stateless session and secures routes:
  - `/api/auth/**` and OpenAPI endpoints are public.
  - All other routes require authentication.
- `CustomUserDetailsService` adapts `User` entity to Spring Security `UserDetails`.
- Roles kept as strings on `User.role` (e.g., `Tutor`, `Student`, `Admin`). Translated to Spring authorities as `ROLE_ADMIN`, `ROLE_TUTOR`, etc.
- Secret and expiration managed via `application.yml` and should be provided via environment variables in production or a secret manager.

**Authentication Structure**
- `AuthController` contains endpoints for authentication (login/register). Implementation intentionally left unimplemented: replace placeholder with secure password verification (BCrypt) and token issuance.
- `JwtUtils` handles token generation and validation.
- `JwtAuthenticationFilter` reads `Authorization: Bearer <token>` headers and sets the security context.

**DTO Strategy**
- Single-purpose DTOs under `dto/` grouped by feature (e.g., `AuthDtos`, `UserDto`).
- Use Jakarta Validation (`@Valid`, `@NotBlank`, `@Email`, etc.) for inbound request validation in controllers.
- Keep DTOs fat on validation rules, thin on behavioral code. Map between DTO and entity in service layer or via mappers.

**Entity Strategy**
- Entities live in `entity/` and map columns exactly to `docs/05_DATABASE_SPEC.md`.
- Use surrogate integer primary keys (`IDENTITY`) as documented.
- Timestamps use `OffsetDateTime`; DB column type `DATETIME2(7)` is reflected in SQL migration.
- Keep domain invariants enforced in service layer (not in controllers), with database constraints as a second layer.

**Repository Strategy**
- Use Spring Data JPA `JpaRepository` interfaces for each aggregate root (e.g., `UserRepository`).
- Keep repository methods expressive and limited (findByEmail, findByRole, etc.).
- Do not place business rules in repository; keep them in services.

**Exception Handling Structure**
- `ApiException` for predictable business errors thrown by services.
- `GlobalExceptionHandler` (`@RestControllerAdvice`) maps exceptions to HTTP responses and consistent error payloads.
- Validation errors return a structured `errors` map keyed by field name.
- Unexpected exceptions return generic 500 message; logging captures full stack trace.

**Response Wrapper**
- `ApiResponse<T>` generic response wrapper for successful responses: `{ success, data, message }`.
- Errors use standard error payloads from `GlobalExceptionHandler`.

**Logging**
- Use SLF4J (Logback) with package-based levels in `application.yml`.
- Services and controllers should use `Logger` to record important events at appropriate levels (INFO/WARN/ERROR).

**Config Management**
- `application.yml` holds per-environment defaults. Secrets (JWT secret, DB password) must be injected from environment or a vault in production.
- Flyway auto-applies migrations from `classpath:db/migration` on startup.

**Database Migration Structure**
- Baseline Flyway SQL migrations in `src/main/resources/db/migration/V1__*.sql`.
- Keep migrations idempotent and additive. Each feature adds new migration files with increasing V numbers.

**Security Architecture Notes**
- Follow principle of least privilege: return minimal user info in tokens and responses.
- Tokens include subject (email) and expiry only. Avoid storing sensitive data in token payloads.
- Support token revocation with a server-side blacklist or short-lived tokens + refresh tokens architecture (design left to implementation).

**Swagger / OpenAPI Readiness**
- `OpenApiConfig` provides basic OpenAPI info. `springdoc-openapi` dependency exposes `/swagger-ui.html` and `/v3/api-docs` once controllers are implemented.

**Naming Conventions**
- Java packages: `com.tutorfinder.backend.<layer>` (controller/service/repository/dto/entity/security/exception/config)
- Classes: `PascalCase` (e.g., `UserRepository`, `AuthController`).
- Controllers: `*Controller` and REST path `/api/<resource>`.
- Services: `*Service` for interface, `*ServiceImpl` for default implementation.
- Repositories: `*Repository` extending `JpaRepository<Entity, IdType>`.
- DTOs: `*Request`, `*Response`, or grouped container classes (e.g., `AuthDtos`).
- Database columns and SQL use snake_case to match project docs (e.g., `user_id`, `created_at`).

**What I created**
- Project skeleton with Maven `pom.xml`, basic Spring Boot application, JWT security skeleton, `User` entity, `UserRepository`, DTOs, global exception handler, response wrapper, Flyway baseline migration (users table), and OpenAPI config.

**Next recommended tasks**
1. Implement authentication service with secure BCrypt password checks and token issuance.
2. Add full entity model migrations for Bookings, Payments, Courses, etc., following `docs/05_DATABASE_SPEC.md`.
3. Implement service layer use-cases and controller endpoints per `docs/09_API_SPEC.md` (avoid inventing endpoints; implement according to spec).
4. Integrate secrets management for JWT and DB credentials.

