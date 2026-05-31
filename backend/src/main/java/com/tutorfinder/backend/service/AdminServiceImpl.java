package com.tutorfinder.backend.service;

import com.tutorfinder.backend.dto.AdminDtos.*;
import com.tutorfinder.backend.entity.*;
import com.tutorfinder.backend.repository.*;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class AdminServiceImpl implements AdminService {

    private final UserRepository userRepository;
    private final BookingRepository bookingRepository;
    private final TutorProfileRepository tutorProfileRepository;
    private final JobPostRepository jobPostRepository;
    private final PaymentRepository paymentRepository;

    public AdminServiceImpl(UserRepository userRepository,
                            BookingRepository bookingRepository,
                            TutorProfileRepository tutorProfileRepository,
                            JobPostRepository jobPostRepository,
                            PaymentRepository paymentRepository) {
        this.userRepository = userRepository;
        this.bookingRepository = bookingRepository;
        this.tutorProfileRepository = tutorProfileRepository;
        this.jobPostRepository = jobPostRepository;
        this.paymentRepository = paymentRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public AdminStatsResponse getStats() {
        long totalUsers = userRepository.count();
        long totalTutors = userRepository.countByRole(RoleType.Tutor);
        long totalBookings = bookingRepository.count();
        BigDecimal totalRevenue = paymentRepository.calculateTotalRevenue();

        List<Object[]> rawStats = paymentRepository.getMonthlyRevenueStats();
        List<MonthlyRevenueDto> monthlyStats = rawStats.stream()
                .map(row -> new MonthlyRevenueDto((String) row[0], (BigDecimal) row[1]))
                .collect(Collectors.toList());

        return new AdminStatsResponse(totalUsers, totalTutors, totalBookings, totalRevenue, monthlyStats);
    }

    @Override
    @Transactional(readOnly = true)
    public List<UserSummaryDto> getUsers() {
        return userRepository.findAll().stream()
                .map(u -> new UserSummaryDto(
                        u.getUserId(),
                        u.getFullName(),
                        u.getEmail(),
                        u.getRole().name(),
                        u.getStatus(),
                        u.getCreatedAt()
                ))
                .collect(Collectors.toList());
    }

    @Override
    public UserSummaryDto updateUserStatus(Integer userId, String status) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found with ID: " + userId));
        
        user.setStatus(status);
        user.setUpdatedAt(OffsetDateTime.now(ZoneOffset.UTC));
        User saved = userRepository.save(user);

        return new UserSummaryDto(
                saved.getUserId(),
                saved.getFullName(),
                saved.getEmail(),
                saved.getRole().name(),
                saved.getStatus(),
                saved.getCreatedAt()
        );
    }

    @Override
    @Transactional(readOnly = true)
    public List<BookingSummaryDto> getBookings() {
        return bookingRepository.findAllWithUsers().stream()
                .map(b -> new BookingSummaryDto(
                        b.getBookingId(),
                        b.getStudent().getUserId(),
                        b.getStudent().getFullName(),
                        b.getTutor().getUserId(),
                        b.getTutor().getFullName(),
                        b.getScheduleStart(),
                        b.getScheduleEnd(),
                        b.getStatus(),
                        b.getNotes()
                ))
                .collect(Collectors.toList());
    }

    @Override
    public BookingSummaryDto updateBookingStatus(Integer bookingId, String status) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Booking not found with ID: " + bookingId));

        booking.setStatus(status);
        booking.setUpdatedAt(OffsetDateTime.now(ZoneOffset.UTC));
        Booking saved = bookingRepository.save(booking);

        return new BookingSummaryDto(
                saved.getBookingId(),
                saved.getStudent().getUserId(),
                saved.getStudent().getFullName(),
                saved.getTutor().getUserId(),
                saved.getTutor().getFullName(),
                saved.getScheduleStart(),
                saved.getScheduleEnd(),
                saved.getStatus(),
                saved.getNotes()
        );
    }

    @Override
    @Transactional(readOnly = true)
    public List<TutorVerificationSummaryDto> getVerificationRequests() {
        return tutorProfileRepository.findAllWithTutor().stream()
                .map(tp -> new TutorVerificationSummaryDto(
                        tp.getTutorProfileId(),
                        tp.getTutor().getUserId(),
                        tp.getTutor().getFullName(),
                        tp.getTutor().getEmail(),
                        tp.getSubjects(),
                        tp.getPricePerHour(),
                        tp.getVerificationStatus(),
                        tp.getCreatedAt()
                ))
                .collect(Collectors.toList());
    }

    @Override
    public TutorVerificationSummaryDto updateVerificationStatus(Integer tutorId, String status) {
        TutorProfile profile = tutorProfileRepository.findByTutorUserId(tutorId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Tutor Profile not found for User ID: " + tutorId));

        profile.setVerificationStatus(status);
        profile.setUpdatedAt(OffsetDateTime.now(ZoneOffset.UTC));
        TutorProfile saved = tutorProfileRepository.save(profile);

        return new TutorVerificationSummaryDto(
                saved.getTutorProfileId(),
                saved.getTutor().getUserId(),
                saved.getTutor().getFullName(),
                saved.getTutor().getEmail(),
                saved.getSubjects(),
                saved.getPricePerHour(),
                saved.getVerificationStatus(),
                saved.getCreatedAt()
        );
    }

    @Override
    @Transactional(readOnly = true)
    public List<JobPostSummaryDto> getJobPosts() {
        return jobPostRepository.findAllWithStudent().stream()
                .map(j -> new JobPostSummaryDto(
                        j.getJobPostId(),
                        j.getStudent().getUserId(),
                        j.getStudent().getFullName(),
                        j.getSubjectCode(),
                        j.getGradeLevel(),
                        j.getLearningMethod(),
                        j.getLocation(),
                        j.getStatus(),
                        j.getCreatedAt()
                ))
                .collect(Collectors.toList());
    }

    @Override
    public JobPostSummaryDto updateJobPostStatus(Integer jobPostId, String status) {
        JobPost jobPost = jobPostRepository.findById(jobPostId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Job Post not found with ID: " + jobPostId));

        jobPost.setStatus(status);
        jobPost.setUpdatedAt(OffsetDateTime.now(ZoneOffset.UTC));
        JobPost saved = jobPostRepository.save(jobPost);

        return new JobPostSummaryDto(
                saved.getJobPostId(),
                saved.getStudent().getUserId(),
                saved.getStudent().getFullName(),
                saved.getSubjectCode(),
                saved.getGradeLevel(),
                saved.getLearningMethod(),
                saved.getLocation(),
                saved.getStatus(),
                saved.getCreatedAt()
        );
    }
}
