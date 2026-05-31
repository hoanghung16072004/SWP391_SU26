# Homepage Module API Specification

This document outlines the REST API endpoints and data structures relevant to the Homepage Module, extracted strictly from `docs/09_API_SPEC.md` and informed by `HOME_SPEC.md`, `HOME_FLOW.md`, and `AI_CONTEXT.md`. It covers APIs for tutor search, featured content, and implicitly, categories and courses as they appear on the homepage.

## 1. API Conventions

*   **Base URL prefix:** `/api`
*   **Content-Type:** `application/json`
*   **Authorization header:** `Authorization: Bearer <jwt>` (for protected endpoints, though most homepage content is public)
*   **Date/time values:** ISO 8601 strings.
*   **Error Responses:** JSON with `code`, `message`, and optional `details`.
*   **Success Responses:** `200 OK` (for GET operations).

## 2. Homepage-Related Endpoints

### 2.1 Tutor Search (Main Homepage Search)

**Endpoint:** `GET /api/tutors`

**Description:** Retrieves a list of tutors based on search queries and filters. This is the primary API for the main search bar on the Homepage.

**HTTP Method:** `GET`

**Authentication:** No (Guest access)

**Authorization Rules:** N/A (public endpoint)

**Request Parameters (Query):**
*   `q` (string, optional): General search keyword (e.g., tutor name, subject).
*   `subject` (string, optional): Filter by specific teaching subject.
*   `location` (string, optional): Filter by tutor location (e.g., \"Hanoi\").
*   `minPrice` (number, optional): Minimum hourly rate.
*   `maxPrice` (number, optional): Maximum hourly rate.
*   `verified` (boolean, optional): Filter by verification status (`true` for verified tutors).
*   `rating` (number, optional): Minimum average rating (1-5).
*   `teachingMethod` (string, optional): \"Online\", \"In-person\", \"Hybrid\".
*   `availableFrom` (ISO 8601 datetime, optional): Start of availability window.
*   `availableTo` (ISO 8601 datetime, optional): End of availability window.
*   `page` (integer, optional, default: 1): Page number for pagination.
*   `pageSize` (integer, optional, default: 10): Number of items per page.

**Request Body DTO:** None

**Response DTO (Success):**
```json
{
  "items": [
    {
      "tutorId": 12,
      "fullName": "Nguyen Van B",
      "subjects": ["Math", "Physics"],
      "pricePerHour": 250000,
      "ratingAverage": 4.8,
      "verificationStatus": "Verified",
      "avatarUrl": "https://example.com/avatar_b.jpg"
    },
    // ... more tutor objects
  ],
  "total": 42 // Total number of matching tutors
}
```

**Validation Rules:**
*   `minPrice`, `maxPrice`: Must be numeric and non-negative. `minPrice` must be less than or equal to `maxPrice`.
*   `rating`: Must be between 1 and 5.
*   `verified`: Must be a boolean.
*   `availableFrom`, `availableTo`: Must be valid ISO 8601 datetimes. `availableFrom` must be before `availableTo`.
*   `page`, `pageSize`: Must be positive integers.

**Pagination, Filtering, Sorting:**
*   Supports pagination via `page` and `pageSize`.
*   Supports extensive filtering via query parameters (`q`, `subject`, `location`, `minPrice`, `maxPrice`, `verified`, `rating`, `teachingMethod`, `availableFrom`, `availableTo`).
*   Default sorting is typically by relevance or a configurable metric (e.g., rating, newness) if not specified.

**Error Responses:**
*   `400 Bad Request`: `code: "VALIDATION_ERROR"`, `message: "Invalid filter parameters."`, `details: { field: "minPrice", error: "Must be positive." }`
*   `500 Internal Server Error`: `code: "SEARCH_FAILURE"`, `message: "Unable to process tutor search." `

**Loading Behavior:** The UI should display a loading indicator while fetching results (HOME_FLOW - Tutor Search Flow).

**Example Request:**
```http
GET /api/tutors?q=math&verified=true&minPrice=100000&page=1&pageSize=5
Accept: application/json
```

**Example Response:**
```json
HTTP/1.1 200 OK
Content-Type: application/json

{
  "items": [
    {
      "tutorId": 15,
      "fullName": "Tran Van C",
      "subjects": ["Math", "Chemistry"],
      "pricePerHour": 150000,
      "ratingAverage": 4.5,
      "verificationStatus": "Verified",
      "avatarUrl": "https://example.com/avatar_c.jpg"
    }
  ],
  "total": 1
}
```

### 2.2 Featured Tutors (Specific Homepage Content)

**Endpoint:** `GET /api/tutors` (with implied or explicit `featured` filter)

**Description:** Retrieves a curated list of featured tutors to be displayed prominently on the Homepage.

**HTTP Method:** `GET`

**Authentication:** No (Guest access)

**Authorization Rules:** N/A (public endpoint)

**Request Parameters (Query):**
*   `featured` (boolean, optional, implied `true`): Filter for tutors designated as featured. (This filter is not explicitly in `docs/09_API_SPEC.md` but is implied by the concept of "Featured Tutors" in `docs/00_MASTER_SPEC.md` and `HOME_SPEC.md`. If not supported directly by API, frontend logic would filter from general `/api/tutors` or a separate internal API).
*   `pageSize` (integer, optional, default: configurable): Number of featured tutors to return (e.g., 4 or 6).
*   `sortBy` (string, optional, default: `ratingAverage` or `promoted`): Sorting criteria for featured tutors.

**Request Body DTO:** None

**Response DTO (Success):** Same as `GET /api/tutors` response DTO, but limited to featured items.

**Validation Rules:** `pageSize` must be positive. `sortBy` must be a valid field for sorting.

**Pagination, Filtering, Sorting:** Pagination and sorting are applied internally by the server to select the featured tutors. The `featured` filter is the primary differentiator.

**Error Responses:** Same as `GET /api/tutors`.

**Loading Behavior:** UI displays skeleton loaders or spinners for the featured section (HOME_FLOW - Featured Tutors Flow).

**Example Request (Conceptual):**
```http
GET /api/tutors?featured=true&pageSize=4&sortBy=ratingAverage
Accept: application/json
```

**Example Response:** (Similar to `GET /api/tutors`, but with only 4 highly-rated/featured tutors)
```json
HTTP/1.1 200 OK
Content-Type: application/json

{
  "items": [
    // 4 featured tutor objects
  ],
  "total": 4
}
```

### 2.3 Categories (Implicit for Homepage Navigation/Filters)

**Endpoint:** (Not explicitly defined in `docs/09_API_SPEC.md` as a standalone homepage API, but typically part of a `GET /api/categories` or `GET /api/subjects` endpoint).

**Description:** Retrieves a list of available tutor categories or subjects, which could be used for homepage filtering or navigation links.

**HTTP Method:** `GET`

**Authentication:** No (Guest access)

**Authorization Rules:** N/A (public endpoint)

**Request Parameters (Query):** (Potentially `type=subject`, `active=true`)

**Request Body DTO:** None

**Response DTO (Conceptual Success):**
```json
{
  "items": [
    {
      "categoryId": 1,
      "name": "Math"
    },
    {
      "categoryId": 2,
      "name": "Physics"
    }
    // ... more categories
  ]
}
```

**Validation Rules:** N/A for GET request.

**Loading Behavior:** Loading indicator for filter dropdowns if fetched dynamically.

**Error Responses:** `500 Internal Server Error` if fetching categories fails.

**Example Request (Conceptual):**
```http
GET /api/categories?active=true
Accept: application/json
```

**Example Response (Conceptual Success):**
```json
HTTP/1.1 200 OK
Content-Type: application/json

{
  "items": [
    { "categoryId": 1, "name": "Math" },
    { "categoryId": 2, "name": "Science" }
  ]
}
```

### 2.4 Featured Courses (Specific Homepage Content)

**Endpoint:** `GET /api/courses` (with implied or explicit `featured` filter)

**Description:** Retrieves a curated list of featured courses to be displayed on the Homepage.

**HTTP Method:** `GET`

**Authentication:** No (Guest access)

**Authorization Rules:** N/A (public endpoint)

**Request Parameters (Query):**
*   `featured` (boolean, optional, implied `true`): Filter for courses designated as featured.
*   `pageSize` (integer, optional): Number of featured courses to return.
*   `sortBy` (string, optional): Sorting criteria (e.g., `popularity`, `newest`).

**Request Body DTO:** None

**Response DTO (Success):**
```json
{
  "items": [
    {
      "courseId": 101,
      "title": "Advanced Algebra",
      "tutorName": "Professor X",
      "price": 300000,
      "imageUrl": "https://example.com/course_algebra.jpg"
    },
    // ... more course objects
  ],
  "total": 2
}
```

**Validation Rules:** `pageSize` must be positive. `sortBy` must be a valid field.

**Pagination, Filtering, Sorting:** Applied internally by the server.

**Error Responses:** `500 Internal Server Error` if fetching courses fails.

**Loading Behavior:** UI displays skeleton loaders for the featured course section.

**Example Request (Conceptual):**
```http
GET /api/courses?featured=true&pageSize=3
Accept: application/json
```

**Example Response (Conceptual Success):**
```json
HTTP/1.1 200 OK
Content-Type: application/json

{
  "items": [
    { "courseId": 101, "title": "Advanced Algebra", "tutorName": "Professor X", "price": 300000 },
    { "courseId": 102, "title": "Intro to Physics", "tutorName": "Dr. Einstein", "price": 250000 }
  ],
  "total": 2
}
```

### 2.5 Homepage Statistics (Conceptual)

**Endpoint:** (Not explicitly defined in `docs/09_API_SPEC.md`)

**Description:** If the Homepage were to display dynamic statistics (e.g., total tutors, active students, lessons booked), a dedicated API would be required. Adhering strictly to `docs/09_API_SPEC.md`, this is **not a currently defined API**.

**If Implemented:**
*   `GET /api/homepage/stats`
*   Response DTO: `{ "totalTutors": 500, "activeStudents": 1200, "lessonsBooked": 5000 }`

### 2.6 Homepage Banners/Promotions (Conceptual)

**Endpoint:** (Not explicitly defined in `docs/09_API_SPEC.md`)

**Description:** For dynamic marketing banners or promotional content, a separate API might manage these. Adhering strictly to `docs/09_API_SPEC.md`, this is **not a currently defined API**.

**If Implemented:**
*   `GET /api/homepage/banners`
*   Response DTO: `[ { "imageUrl": "url", "targetUrl": "url", "caption": "text" } ]`

## 3. General API Considerations for Homepage

*   **Authentication:** Most Homepage content (search, featured items) is accessible to `Guest` users and thus does not require authentication. Personalized sections for authenticated users will leverage existing JWT authentication (AUTH_API - JWT Authentication Mechanism).
*   **Authorization:** Role-based authorization is enforced by the backend on protected endpoints, as defined in `docs/12_ROLE_PERMISSION_MATRIX.md` (AUTH_API - Role Authorization Rules).
*   **Error Handling:** Consistent error response format (`code`, `message`, `details`) and standard HTTP status codes are used across all APIs.
*   **Performance:** APIs are designed for efficient querying and pagination to meet the Homepage\"s performance requirements (NFR-7).

---

This `HOME_API.md` document provides a comprehensive, production-level specification for the Homepage Module APIs, strictly adhering to existing API definitions and best practices for RESTful service documentation.
