package com.tutorfinder.backend.service;

import com.tutorfinder.backend.dto.AdminDtos.*;
import java.util.List;

public interface AdminService {

    AdminStatsResponse getStats();

    List<UserSummaryDto> getUsers();

    UserSummaryDto updateUserStatus(Integer userId, String status);

    List<BookingSummaryDto> getBookings();

    BookingSummaryDto updateBookingStatus(Integer bookingId, String status);

    List<TutorVerificationSummaryDto> getVerificationRequests();

    TutorVerificationSummaryDto updateVerificationStatus(Integer tutorId, String status);

    List<JobPostSummaryDto> getJobPosts();

    JobPostSummaryDto updateJobPostStatus(Integer jobPostId, String status);
}
