# Homepage Module Flow Diagram and Details

This document details the user flows and system interactions for the TutorFinder Homepage Module, covering various scenarios from initial loading to user interactions and role-based content display. It is strictly based on `HOME_SPEC.md`, `AI_CONTEXT.md`, and other existing project documentation.

## 1. Homepage Loading Flow

**Actors:** User, Frontend UI (UI), Backend API (B)

**Triggers:** User navigates to the application\"s root URL (`/`) or explicitly clicks the "Home" link.

**Preconditions:** The client-side application is loaded (browser has received initial HTML, CSS, JS). Network connectivity is available.

**Main Flow:**
1.  **User** requests the Homepage.
2.  **UI** checks for an existing authentication token (JWT) in client-side storage.
3.  **UI** determines if the user is `Guest` or potentially `Authenticated`.
4.  **UI** renders initial loading state for the Homepage.
5.  **UI** (if token exists) attempts to validate the JWT with the **B** (or trusts client-side validity for initial render).
6.  **UI** sends a `GET /api/tutors` request (with optional filters for featured tutors) to **B**.
7.  **B** processes the request and returns a list of tutors (NFR-7: within 2 seconds).
8.  **UI** receives tutor data and renders the "Featured Tutors" section.
9.  **UI** (if authenticated) fetches user-specific data (e.g., unread notifications, upcoming bookings) via relevant APIs.
10. **UI** updates the Homepage to display personalized content and relevant navigation based on the user\"s role.
11. **UI** transitions from loading state to fully rendered Homepage.

**Alternative Flow (No Network/API Error):**
1.  **UI** attempts to fetch data from **B**.
2.  **B** responds with `500 Internal Server Error` or network error occurs.
3.  **UI** displays a general error message (e.g., "Unable to load content. Please try again.").
4.  **UI** may offer a retry option.

**Loading States:**
*   Initial page load: Skeleton loaders or generic loading spinners.
*   Data fetching: Specific loading indicators for sections (e.g., "Loading Tutors...").

**Error States:**
*   Network error message prominently displayed.
*   Partial content loading with error message for failed sections.

## 2. Guest Homepage Flow

**Actors:** Guest, Homepage UI (UI), Backend API (B)

**Triggers:** User accesses the Homepage without an active session or valid authentication token.

**Preconditions:** User is unauthenticated. Homepage has loaded its basic structure.

**Main Flow:**
1.  **UI** renders the Homepage for a `Guest` user.
2.  **UI** displays public sections: Hero with main search, Featured Tutors/Courses (if fetched), How It Works, Footer.
3.  **UI** prominently displays "Register" and "Login" calls-to-action.
4.  **Guest** can interact with public features (e.g., use search bar, view tutor profiles).
5.  **Guest** attempts an authenticated action (e.g., click "Favorite Tutor").
6.  **UI** intercepts the action and prompts the **Guest** to `Login` or `Register`.
7.  **Guest** navigates to `LoginPage` or `RegisterPage`.

**Loading States:**
*   Same as Homepage Loading Flow for public content.

**Error States:**
*   API errors for public data fetching are handled as in Homepage Loading Flow.

## 3. Authenticated Homepage Flow

**Actors:** Authenticated User (Student/Tutor/Admin), Homepage UI (UI), Backend API (B), Authentication Module (AuthM)

**Triggers:** User accesses the Homepage with an active session (valid JWT).

**Preconditions:** User is authenticated, and their `Role` is available (from JWT).

**Main Flow:**
1.  **UI** loads the Homepage.
2.  **AuthM** provides `User.Role` from the decoded JWT.
3.  **UI** conditionally renders personalized sections and navigation based on `User.Role` (as per `HOME_SPEC.md` and `docs/12_ROLE_PERMISSION_MATRIX.md`).
4.  **UI** fetches role-specific data (e.g., upcoming bookings for `Student`, pending verifications for `Admin`).
5.  **UI** displays relevant dashboard widgets, quick links, and unread notifications.
6.  **Authenticated User** interacts with role-specific features directly from the Homepage.

**Loading States:**
*   Loading indicators for personalized sections while data is fetched.

**Error States:**
*   Errors fetching personalized data are displayed within their respective widgets/sections.
*   `401 Unauthorized` for expired JWTs leads to redirection to `LoginPage`.
*   `403 Forbidden` if an authenticated user somehow attempts an unauthorized action via direct URL manipulation (though primarily handled by backend API authorization).

## 4. Tutor Search Flow

**Actors:** User (Guest/Authenticated), Homepage UI (UI), Backend API (B), TutorList Screen

**Triggers:** User enters search terms or applies filters in the Homepage search bar.

**Preconditions:** Homepage is loaded. Search bar is visible and interactive.

**Main Flow:**
1.  **User** types keywords or selects filter options in the Homepage search bar.
2.  **UI** gathers search parameters.
3.  **UI** sends `GET /api/tutors` request with query parameters (e.g., `q=math`, `subject=math`) to **B**.
4.  **B** executes the search against the `Users` and `TutorProfiles` tables, applying filters.
5.  **B** returns a paginated list of matching tutors (NFR-7: within 2 seconds).
6.  **UI** receives the search results.
7.  **UI** navigates to the `TutorList Screen`, displaying the results.

**Alternative Flow (No Results):**
1.  **B** returns an empty list of tutors.
2.  **UI** on `TutorList Screen` displays a "No tutors found for your search" message.

**Exception Flow (Search API Error):**
1.  **B** encounters an error during search execution.
2.  **B** responds with `500 Internal Server Error` or `400 Bad Request`.
3.  **UI** displays an error message on the `TutorList Screen`: "Unable to perform search. Please try again."

**Loading States:**
*   Spinner or loading text displayed near the search bar or on redirect to `TutorList`.

**Error States:**
*   Error message displayed on `TutorList` screen if search fails.

## 5. Featured Tutors Flow

**Actors:** Homepage UI (UI), Backend API (B)

**Triggers:** Homepage loads.

**Preconditions:** Homepage is loaded. API for fetching featured tutors is available.

**Main Flow:**
1.  **UI** sends a `GET /api/tutors` request to **B** with specific parameters to retrieve a curated list of featured tutors (e.g., `featured=true`, `pageSize=4`).
2.  **B** queries `TutorProfiles` and `Users` tables, applying logic for "featured" criteria (e.g., high rating, verified status, promotional).
3.  **B** returns a list of featured tutor profiles.
4.  **UI** receives the data and renders the "Featured Tutors" section on the Homepage.

**Alternative Flow (No Featured Tutors):**
1.  **B** returns an empty list or an error indicating no featured tutors.
2.  **UI** gracefully hides the "Featured Tutors" section or displays a "No featured tutors currently available" message.

**Exception Flow (API Error):**
1.  **B** encounters an error while fetching featured tutors.
2.  **B** responds with an error status.
3.  **UI** displays a localized error message within the section or hides it entirely.

**Loading States:**
*   Skeleton loader or spinner within the "Featured Tutors" section during data fetching.

**Error States:**
*   Error message displayed within the section.

## 6. Navigation Flow

**Actors:** User, Homepage UI (UI), Authentication Module (AuthM)

**Triggers:** User clicks on a navigation link or button.

**Preconditions:** Homepage is loaded. Navigation elements are visible.

**Main Flow:**
1.  **User** clicks a navigation element (e.g., "Courses", "Login", "Dashboard").
2.  **UI** checks the clicked link\"s target and, if necessary, the user\"s authentication status and role (via **AuthM**).
3.  **UI** navigates to the target page:
    *   `RegisterPage`/`LoginPage` if `Guest` and accessing auth-related links.
    *   `Dashboard` or `TutorProfileEdit` if `Authenticated` and `Tutor`.
    *   `TutorList`, `CourseList`, `AboutUs`, `ContactPage` (public access).
    *   Role-specific pages (e.g., `UserManagement` for `Admin`).

**Alternative Flow (Unauthorized Navigation Attempt - Frontend Guard):**
1.  **Authenticated User** clicks a link to a page they are not authorized for (e.g., `Student` clicks hidden "Admin Dashboard" link via direct URL access).
2.  **UI** (frontend authorization logic, if implemented) redirects to a generic error page or the Homepage with a message "Access Denied" before making API calls.

**Exception Flow (API Error on Target Page):**
1.  Navigation occurs, but the target page fails to load its own data due to an API error.
2.  The target page displays its own error handling (e.g., "Unable to load bookings").

**Loading States:**
*   Page transition loading indicators.

**Error States:**
*   "Access Denied" message for unauthorized navigation attempts.

## 7. Responsive Behavior Flow

**Actors:** User, Homepage UI (UI), Browser/Device

**Triggers:** User opens the Homepage on a device, or resizes the browser window.

**Preconditions:** Homepage is loaded.

**Main Flow:**
1.  **User** opens the Homepage on their **Browser/Device**.
2.  **UI** detects the screen width and adjusts its layout and components (e.g., responsive CSS breakpoints, media queries).
3.  If on a small screen (mobile):
    *   The Hero section adapts (e.g., image scales, text sizes adjust).
    *   Grid layouts (Featured Tutors) collapse to a single column.
    *   Navigation transforms into a hamburger menu.
4.  If on a larger screen (tablet/desktop):
    *   Layouts revert to multi-column or wider configurations.
    *   Navigation remains as a visible menu bar.
5.  **User** resizes **Browser/Device** window.
6.  **UI** dynamically re-adjusts the layout in real-time.

**Loading States:**
*   The responsive rendering is part of the initial page load.

**Error States:**
*   Layout rendering failures are typically CSS/JS issues, not directly handled by specific error messages in this flow.

---

This `HOME_FLOW.md` document provides a comprehensive, production-level breakdown of user and system interactions for the Homepage Module, strictly adhering to the existing project documentation and focusing solely on homepage-related flows.
