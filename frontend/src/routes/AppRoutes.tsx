import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { RoleRoute } from './RoleRoute';
import AuthLayout from '../layout/AuthLayout';
import DefaultLayout from '../layout/DefaultLayout';
import AdminLayout from '../layout/AdminLayout';
import Loader from '../components/ui/Loader';

const LoginPage = lazy(() => import('../features/auth/LoginPage'));
const RegisterPage = lazy(() => import('../features/auth/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('../features/auth/ForgotPasswordPage'));
const OtpVerificationPage = lazy(() => import('../features/auth/OtpVerificationPage'));
const TutorListPage = lazy(() => import('../features/tutors/TutorListPage'));
const TutorProfilePage = lazy(() => import('../features/tutors/TutorProfilePage'));
const HomePage = lazy(() => import('../features/home/HomePage'));
const FavoriteTutorsPage = lazy(() => import('../features/tutors/FavoriteTutorsPage'));
const BookingPage = lazy(() => import('../features/booking/BookingPage'));
const SchedulePage = lazy(() => import('../features/booking/SchedulePage'));
const TutorSchedulePage = lazy(() => import('../features/booking/TutorSchedulePage'));
const RequestListPage = lazy(() => import('../features/booking/RequestListPage'));
const RequestDetailPage = lazy(() => import('../features/booking/RequestDetailPage'));
const PaymentPage = lazy(() => import('../features/payment/PaymentPage'));
const PaymentProcessingPage = lazy(() => import('../features/payment/PaymentProcessingPage'));
const PaymentHistoryPage = lazy(() => import('../features/payment/PaymentHistoryPage'));
const ChatPage = lazy(() => import('../features/chat/ChatPage'));
const CourseListPage = lazy(() => import('../features/courses/CourseListPage'));
const CourseDetailPage = lazy(() => import('../features/courses/CourseDetailPage'));
const CourseManagementPage = lazy(() => import('../features/courses/CourseManagementPage'));
const MaterialUploadPage = lazy(() => import('../features/materials/MaterialUploadPage'));
const JobBoardPage = lazy(() => import('../features/job/JobBoardPage'));
const JobDetailPage = lazy(() => import('../features/job/JobDetailPage'));
const CreateJobPostPage = lazy(() => import('../features/job/CreateJobPostPage'));
const MyJobPostsPage = lazy(() => import('../features/job/MyJobPostsPage'));
const NotificationCenterPage = lazy(() => import('../features/notifications/NotificationCenterPage'));
const UserManagementPage = lazy(() => import('../features/admin/UserManagementPage'));
const AdminVerifyDashboardPage = lazy(() => import('../features/admin/AdminVerifyDashboardPage'));
const AdminJobApprovalPage = lazy(() => import('../features/admin/AdminJobApprovalPage'));
const BookingManagementPage = lazy(() => import('../features/admin/BookingManagementPage'));
const AdminDashboardPage = lazy(() => import('../features/admin/AdminDashboardPage'));
const TutorManagementPage = lazy(() => import('../features/admin/TutorManagementPage'));
const SettingsPage = lazy(() => import('../features/admin/SettingsPage'));
const UnauthorizedPage = lazy(() => import('../features/auth/UnauthorizedPage'));

function AppRoutes() {
  return (
    <Suspense fallback={<Loader />}> 
      <Routes>
        <Route path="/auth" element={<AuthLayout />}>
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="forgot-password" element={<ForgotPasswordPage />} />
          <Route path="verify-otp" element={<OtpVerificationPage />} />
        </Route>
        <Route path="/unauthorized" element={<UnauthorizedPage />} />

        <Route element={<DefaultLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/tutors" element={<TutorListPage />} />
          <Route path="/tutors/:tutorId" element={<TutorProfilePage />} />
          <Route path="/job-board" element={<JobBoardPage />} />
          <Route path="/jobs/:jobPostId" element={<JobDetailPage />} />

          <Route
            path="/favorite-tutors"
            element={
              <ProtectedRoute>
                <FavoriteTutorsPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/booking"
            element={
              <ProtectedRoute>
                <BookingPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/schedules"
            element={
              <ProtectedRoute>
                <SchedulePage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/tutor-schedule"
            element={
              <ProtectedRoute>
                <RoleRoute allowedRoles={['Tutor']}>
                  <TutorSchedulePage />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/requests"
            element={
              <ProtectedRoute>
                <RequestListPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/requests/:requestId"
            element={
              <ProtectedRoute>
                <RequestDetailPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/payment"
            element={
              <ProtectedRoute>
                <PaymentPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/payment-processing"
            element={
              <ProtectedRoute>
                <PaymentProcessingPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/payment-history"
            element={
              <ProtectedRoute>
                <PaymentHistoryPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/chat"
            element={
              <ProtectedRoute>
                <ChatPage />
              </ProtectedRoute>
            }
          />

          <Route path="/courses" element={<CourseListPage />} />
          <Route path="/courses/:courseId" element={<CourseDetailPage />} />
          <Route
            path="/course-management"
            element={
              <ProtectedRoute>
                <RoleRoute allowedRoles={['Tutor']}>
                  <CourseManagementPage />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/material-upload"
            element={
              <ProtectedRoute>
                <RoleRoute allowedRoles={['Tutor']}>
                  <MaterialUploadPage />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/create-job-post"
            element={
              <ProtectedRoute>
                <RoleRoute allowedRoles={['Student', 'Parent']}>
                  <CreateJobPostPage />
                </RoleRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-job-posts"
            element={
              <ProtectedRoute>
                <MyJobPostsPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <NotificationCenterPage />
              </ProtectedRoute>
            }
          />
        </Route>

        <Route
          path="/admin/*"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['Admin']}>
                <AdminLayout />
              </RoleRoute>
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route path="users" element={<UserManagementPage />} />
          <Route path="tutors" element={<TutorManagementPage />} />
          <Route path="bookings" element={<BookingManagementPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="verification" element={<AdminVerifyDashboardPage />} />
          <Route path="job-approval" element={<AdminJobApprovalPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default AppRoutes;
