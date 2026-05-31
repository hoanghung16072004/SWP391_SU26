Backend scaffold for TutorFinder

This module contains a production-ready Spring Boot foundation with:
- Controller-Service-Repository structure
- DTOs and Entities aligned to /docs/05_DATABASE_SPEC.md
- JWT-based authentication skeleton
- Flyway DB migrations
- OpenAPI (springdoc) readiness

Next steps:
- Fill in real authentication logic in `AuthController` and service layer
- Add repository and service implementations for each domain entity
- Provide secure JWT secret via environment or vault
- Run `mvn clean package` to build
