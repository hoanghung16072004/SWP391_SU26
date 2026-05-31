package com.tutorfinder.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.List;

public class AdminDtos {

    public static class MonthlyRevenueDto {
        private String month;
        private BigDecimal total;

        public MonthlyRevenueDto() {}
        public MonthlyRevenueDto(String month, BigDecimal total) {
            this.month = month;
            this.total = total;
        }

        public String getMonth() { return month; }
        public void setMonth(String month) { this.month = month; }
        public BigDecimal getTotal() { return total; }
        public void setTotal(BigDecimal total) { this.total = total; }
    }

    public static class AdminStatsResponse {
        private long totalUsers;
        private long totalTutors;
        private long totalBookings;
        private BigDecimal totalRevenue;
        private List<MonthlyRevenueDto> monthlyStats;

        public AdminStatsResponse() {}
        public AdminStatsResponse(long totalUsers, long totalTutors, long totalBookings, BigDecimal totalRevenue, List<MonthlyRevenueDto> monthlyStats) {
            this.totalUsers = totalUsers;
            this.totalTutors = totalTutors;
            this.totalBookings = totalBookings;
            this.totalRevenue = totalRevenue;
            this.monthlyStats = monthlyStats;
        }

        public long getTotalUsers() { return totalUsers; }
        public void setTotalUsers(long totalUsers) { this.totalUsers = totalUsers; }
        public long getTotalTutors() { return totalTutors; }
        public void setTotalTutors(long totalTutors) { this.totalTutors = totalTutors; }
        public long getTotalBookings() { return totalBookings; }
        public void setTotalBookings(long totalBookings) { this.totalBookings = totalBookings; }
        public BigDecimal getTotalRevenue() { return totalRevenue; }
        public void setTotalRevenue(BigDecimal totalRevenue) { this.totalRevenue = totalRevenue; }
        public List<MonthlyRevenueDto> getMonthlyStats() { return monthlyStats; }
        public void setMonthlyStats(List<MonthlyRevenueDto> monthlyStats) { this.monthlyStats = monthlyStats; }
    }

    public static class UserSummaryDto {
        private Integer userId;
        private String fullName;
        private String email;
        private String role;
        private String status;
        private OffsetDateTime createdAt;

        public UserSummaryDto() {}
        public UserSummaryDto(Integer userId, String fullName, String email, String role, String status, OffsetDateTime createdAt) {
            this.userId = userId;
            this.fullName = fullName;
            this.email = email;
            this.role = role;
            this.status = status;
            this.createdAt = createdAt;
        }

        public Integer getUserId() { return userId; }
        public void setUserId(Integer userId) { this.userId = userId; }
        public String getFullName() { return fullName; }
        public void setFullName(String fullName) { this.fullName = fullName; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getRole() { return role; }
        public void setRole(String role) { this.role = role; }
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
        public OffsetDateTime getCreatedAt() { return createdAt; }
        public void setCreatedAt(OffsetDateTime createdAt) { this.createdAt = createdAt; }
    }

    public static class BookingSummaryDto {
        private Integer bookingId;
        private Integer studentId;
        private String studentName;
        private Integer tutorId;
        private String tutorName;
        private OffsetDateTime scheduleStart;
        private OffsetDateTime scheduleEnd;
        private String status;
        private String notes;

        public BookingSummaryDto() {}
        public BookingSummaryDto(Integer bookingId, Integer studentId, String studentName, Integer tutorId, String tutorName,
                                 OffsetDateTime scheduleStart, OffsetDateTime scheduleEnd, String status, String notes) {
            this.bookingId = bookingId;
            this.studentId = studentId;
            this.studentName = studentName;
            this.tutorId = tutorId;
            this.tutorName = tutorName;
            this.scheduleStart = scheduleStart;
            this.scheduleEnd = scheduleEnd;
            this.status = status;
            this.notes = notes;
        }

        public Integer getBookingId() { return bookingId; }
        public void setBookingId(Integer bookingId) { this.bookingId = bookingId; }
        public Integer getStudentId() { return studentId; }
        public void setStudentId(Integer studentId) { this.studentId = studentId; }
        public String getStudentName() { return studentName; }
        public void setStudentName(String studentName) { this.studentName = studentName; }
        public Integer getTutorId() { return tutorId; }
        public void setTutorId(Integer tutorId) { this.tutorId = tutorId; }
        public String getTutorName() { return tutorName; }
        public void setTutorName(String tutorName) { this.tutorName = tutorName; }
        public OffsetDateTime getScheduleStart() { return scheduleStart; }
        public void setScheduleStart(OffsetDateTime scheduleStart) { this.scheduleStart = scheduleStart; }
        public OffsetDateTime getScheduleEnd() { return scheduleEnd; }
        public void setScheduleEnd(OffsetDateTime scheduleEnd) { this.scheduleEnd = scheduleEnd; }
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
        public String getNotes() { return notes; }
        public void setNotes(String notes) { this.notes = notes; }
    }

    public static class TutorVerificationSummaryDto {
        private Integer tutorProfileId;
        private Integer tutorId;
        private String tutorName;
        private String email;
        private String subjects;
        private BigDecimal pricePerHour;
        private String verificationStatus;
        private OffsetDateTime createdAt;

        public TutorVerificationSummaryDto() {}
        public TutorVerificationSummaryDto(Integer tutorProfileId, Integer tutorId, String tutorName, String email,
                                          String subjects, BigDecimal pricePerHour, String verificationStatus, OffsetDateTime createdAt) {
            this.tutorProfileId = tutorProfileId;
            this.tutorId = tutorId;
            this.tutorName = tutorName;
            this.email = email;
            this.subjects = subjects;
            this.pricePerHour = pricePerHour;
            this.verificationStatus = verificationStatus;
            this.createdAt = createdAt;
        }

        public Integer getTutorProfileId() { return tutorProfileId; }
        public void setTutorProfileId(Integer tutorProfileId) { this.tutorProfileId = tutorProfileId; }
        public Integer getTutorId() { return tutorId; }
        public void setTutorId(Integer tutorId) { this.tutorId = tutorId; }
        public String getTutorName() { return tutorName; }
        public void setTutorName(String tutorName) { this.tutorName = tutorName; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getSubjects() { return subjects; }
        public void setSubjects(String subjects) { this.subjects = subjects; }
        public BigDecimal getPricePerHour() { return pricePerHour; }
        public void setPricePerHour(BigDecimal pricePerHour) { this.pricePerHour = pricePerHour; }
        public String getVerificationStatus() { return verificationStatus; }
        public void setVerificationStatus(String verificationStatus) { this.verificationStatus = verificationStatus; }
        public OffsetDateTime getCreatedAt() { return createdAt; }
        public void setCreatedAt(OffsetDateTime createdAt) { this.createdAt = createdAt; }
    }

    public static class JobPostSummaryDto {
        private Integer jobPostId;
        private Integer studentId;
        private String studentName;
        private String subjectCode;
        private String gradeLevel;
        private String learningMethod;
        private String location;
        private String status;
        private OffsetDateTime createdAt;

        public JobPostSummaryDto() {}
        public JobPostSummaryDto(Integer jobPostId, Integer studentId, String studentName, String subjectCode, String gradeLevel,
                                 String learningMethod, String location, String status, OffsetDateTime createdAt) {
            this.jobPostId = jobPostId;
            this.studentId = studentId;
            this.studentName = studentName;
            this.subjectCode = subjectCode;
            this.gradeLevel = gradeLevel;
            this.learningMethod = learningMethod;
            this.location = location;
            this.status = status;
            this.createdAt = createdAt;
        }

        public Integer getJobPostId() { return jobPostId; }
        public void setJobPostId(Integer jobPostId) { this.jobPostId = jobPostId; }
        public Integer getStudentId() { return studentId; }
        public void setStudentId(Integer studentId) { this.studentId = studentId; }
        public String getStudentName() { return studentName; }
        public void setStudentName(String studentName) { this.studentName = studentName; }
        public String getSubjectCode() { return subjectCode; }
        public void setSubjectCode(String subjectCode) { this.subjectCode = subjectCode; }
        public String getGradeLevel() { return gradeLevel; }
        public void setGradeLevel(String gradeLevel) { this.gradeLevel = gradeLevel; }
        public String getLearningMethod() { return learningMethod; }
        public void setLearningMethod(String learningMethod) { this.learningMethod = learningMethod; }
        public String getLocation() { return location; }
        public void setLocation(String location) { this.location = location; }
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
        public OffsetDateTime getCreatedAt() { return createdAt; }
        public void setCreatedAt(OffsetDateTime createdAt) { this.createdAt = createdAt; }
    }

    public static class UpdateStatusRequest {
        @NotBlank(message = "Status must not be blank.")
        @Pattern(regexp = "Active|Inactive|Suspended", message = "Status must be Active, Inactive, or Suspended.")
        private String status;

        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
    }

    public static class UpdateVerificationRequest {
        @NotBlank(message = "Verification status must not be blank.")
        @Pattern(regexp = "Verified|Rejected", message = "Status must be Verified or Rejected.")
        private String verificationStatus;

        public String getVerificationStatus() { return verificationStatus; }
        public void setVerificationStatus(String verificationStatus) { this.verificationStatus = verificationStatus; }
    }

    public static class UpdateJobStatusRequest {
        @NotBlank(message = "Status must not be blank.")
        @Pattern(regexp = "Approved|Rejected|Closed", message = "Status must be Approved, Rejected, or Closed.")
        private String status;

        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
    }

    public static class UpdateBookingStatusRequest {
        @NotBlank(message = "Status must not be blank.")
        @Pattern(regexp = "Pending|Accepted|Rejected|Completed|Cancelled", message = "Status must be Pending, Accepted, Rejected, Completed, or Cancelled.")
        private String status;

        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
    }
}
