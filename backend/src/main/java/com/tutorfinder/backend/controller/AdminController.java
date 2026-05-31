package com.tutorfinder.backend.controller;

import com.tutorfinder.backend.dto.AdminDtos.*;
import com.tutorfinder.backend.service.AdminService;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin")
public class AdminController {

    private final Logger log = LoggerFactory.getLogger(AdminController.class);
    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping("/stats")
    public ResponseEntity<AdminStatsResponse> getStats() {
        log.info("Admin request for stats dashboard");
        return ResponseEntity.ok(adminService.getStats());
    }

    @GetMapping("/users")
    public ResponseEntity<List<UserSummaryDto>> getUsers() {
        log.info("Admin request for users list");
        return ResponseEntity.ok(adminService.getUsers());
    }

    @PutMapping("/users/{userId}/status")
    public ResponseEntity<UserSummaryDto> updateUserStatus(
            @PathVariable Integer userId,
            @Valid @RequestBody UpdateStatusRequest request) {
        log.info("Admin update user ID={} status to={}", userId, request.getStatus());
        return ResponseEntity.ok(adminService.updateUserStatus(userId, request.getStatus()));
    }

    @GetMapping("/bookings")
    public ResponseEntity<List<BookingSummaryDto>> getBookings() {
        log.info("Admin request for bookings list");
        return ResponseEntity.ok(adminService.getBookings());
    }

    @PutMapping("/bookings/{bookingId}/status")
    public ResponseEntity<BookingSummaryDto> updateBookingStatus(
            @PathVariable Integer bookingId,
            @Valid @RequestBody UpdateBookingStatusRequest request) {
        log.info("Admin update booking ID={} status to={}", bookingId, request.getStatus());
        return ResponseEntity.ok(adminService.updateBookingStatus(bookingId, request.getStatus()));
    }

    @GetMapping("/verification-requests")
    public ResponseEntity<List<TutorVerificationSummaryDto>> getVerificationRequests() {
        log.info("Admin request for tutor verification requests");
        return ResponseEntity.ok(adminService.getVerificationRequests());
    }

    @PutMapping("/verification-requests/{tutorId}")
    public ResponseEntity<TutorVerificationSummaryDto> updateVerificationStatus(
            @PathVariable Integer tutorId,
            @Valid @RequestBody UpdateVerificationRequest request) {
        log.info("Admin update tutor ID={} verification status to={}", tutorId, request.getVerificationStatus());
        return ResponseEntity.ok(adminService.updateVerificationStatus(tutorId, request.getVerificationStatus()));
    }

    @GetMapping("/job-posts")
    public ResponseEntity<List<JobPostSummaryDto>> getJobPosts() {
        log.info("Admin request for job posts list");
        return ResponseEntity.ok(adminService.getJobPosts());
    }

    @PutMapping("/job-posts/{jobPostId}/status")
    public ResponseEntity<JobPostSummaryDto> updateJobPostStatus(
            @PathVariable Integer jobPostId,
            @Valid @RequestBody UpdateJobStatusRequest request) {
        log.info("Admin update job post ID={} status to={}", jobPostId, request.getStatus());
        return ResponseEntity.ok(adminService.updateJobPostStatus(jobPostId, request.getStatus()));
    }
}
