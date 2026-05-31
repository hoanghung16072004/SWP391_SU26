import axiosClient from './axiosClient';

export interface MonthlyRevenue {
  month: string;
  total: number;
}

export interface AdminStats {
  totalUsers: number;
  totalTutors: number;
  totalBookings: number;
  totalRevenue: number;
  monthlyStats: MonthlyRevenue[];
}

export interface UserSummary {
  userId: number;
  fullName: string;
  email: string;
  role: string;
  status: string;
  createdAt: string;
}

export interface BookingSummary {
  bookingId: number;
  studentId: number;
  studentName: string;
  tutorId: number;
  tutorName: string;
  scheduleStart: string;
  scheduleEnd: string;
  status: string;
  notes: string;
}

export interface TutorVerificationSummary {
  tutorProfileId: number;
  tutorId: number;
  tutorName: string;
  email: string;
  subjects: string;
  pricePerHour: number;
  verificationStatus: string;
  createdAt: string;
}

export interface JobPostSummary {
  jobPostId: number;
  studentId: number;
  studentName: string;
  subjectCode: string;
  gradeLevel: string;
  learningMethod: string;
  location: string;
  status: string;
  createdAt: string;
}

export const adminApi = {
  getStats: () => axiosClient.get<AdminStats>('/v1/admin/stats'),
  
  getUsers: () => axiosClient.get<UserSummary[]>('/v1/admin/users'),
  updateUserStatus: (userId: number, status: 'Active' | 'Inactive' | 'Suspended') => 
    axiosClient.put<UserSummary>(`/v1/admin/users/${userId}/status`, { status }),

  getBookings: () => axiosClient.get<BookingSummary[]>('/v1/admin/bookings'),
  updateBookingStatus: (bookingId: number, status: string) =>
    axiosClient.put<BookingSummary>(`/v1/admin/bookings/${bookingId}/status`, { status }),

  getVerificationRequests: () => axiosClient.get<TutorVerificationSummary[]>('/v1/admin/verification-requests'),
  updateVerificationStatus: (tutorId: number, verificationStatus: 'Verified' | 'Rejected') =>
    axiosClient.put<TutorVerificationSummary>(`/v1/admin/verification-requests/${tutorId}`, { verificationStatus }),

  getJobPosts: () => axiosClient.get<JobPostSummary[]>('/v1/admin/job-posts'),
  updateJobPostStatus: (jobPostId: number, status: 'Approved' | 'Rejected' | 'Closed') =>
    axiosClient.put<JobPostSummary>(`/v1/admin/job-posts/${jobPostId}/status`, { status })
};
