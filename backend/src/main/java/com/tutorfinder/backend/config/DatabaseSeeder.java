package com.tutorfinder.backend.config;

import com.tutorfinder.backend.entity.*;
import com.tutorfinder.backend.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final TutorProfileRepository tutorProfileRepository;
    private final BookingRepository bookingRepository;
    private final PaymentRepository paymentRepository;
    private final PasswordEncoder passwordEncoder;

    public DatabaseSeeder(UserRepository userRepository,
                          TutorProfileRepository tutorProfileRepository,
                          BookingRepository bookingRepository,
                          PaymentRepository paymentRepository,
                          PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.tutorProfileRepository = tutorProfileRepository;
        this.bookingRepository = bookingRepository;
        this.paymentRepository = paymentRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        // 1. Seed Admin
        User admin = userRepository.findByEmail("admin@tutorfinder.com").orElse(null);
        if (admin == null) {
            admin = new User();
            admin.setFullName("Platform Administrator");
            admin.setEmail("admin@tutorfinder.com");
            admin.setPasswordHash(passwordEncoder.encode("Admin@123"));
            admin.setRole(RoleType.Admin);
            admin.setStatus("Active");
            admin.setCreatedAt(OffsetDateTime.now(ZoneOffset.UTC).minusDays(10));
            admin = userRepository.save(admin);
            System.out.println("Seeded Default Admin: admin@tutorfinder.com / Admin@123");
        }

        // 2. Seed Student
        User student = userRepository.findByEmail("student@tutorfinder.com").orElse(null);
        if (student == null) {
            student = new User();
            student.setFullName("Nguyen Student");
            student.setEmail("student@tutorfinder.com");
            student.setPasswordHash(passwordEncoder.encode("Student@123"));
            student.setRole(RoleType.Student);
            student.setStatus("Active");
            student.setCreatedAt(OffsetDateTime.now(ZoneOffset.UTC).minusDays(9));
            student = userRepository.save(student);
            System.out.println("Seeded Default Student: student@tutorfinder.com / Student@123");
        }

        // 3. Seed Tutor
        User tutor = userRepository.findByEmail("tutor@tutorfinder.com").orElse(null);
        if (tutor == null) {
            tutor = new User();
            tutor.setFullName("Tran Tutor");
            tutor.setEmail("tutor@tutorfinder.com");
            tutor.setPasswordHash(passwordEncoder.encode("Tutor@123"));
            tutor.setRole(RoleType.Tutor);
            tutor.setStatus("Active");
            tutor.setCreatedAt(OffsetDateTime.now(ZoneOffset.UTC).minusDays(8));
            tutor = userRepository.save(tutor);
            System.out.println("Seeded Default Tutor: tutor@tutorfinder.com / Tutor@123");

            // 4. Seed Tutor Profile
            TutorProfile tutorProfile = new TutorProfile();
            tutorProfile.setTutor(tutor);
            tutorProfile.setBio("Hello, I am a software engineer with 5 years of tutoring mathematics and coding.");
            tutorProfile.setExperience("5 years of tutoring");
            tutorProfile.setSubjects("Math, IT, Physics");
            tutorProfile.setPricePerHour(BigDecimal.valueOf(250000));
            tutorProfile.setVerificationStatus("Verified");
            tutorProfile.setTeachingMethod("Online");
            tutorProfile.setLocation("Hanoi");
            tutorProfile.setRatingAverage(BigDecimal.valueOf(4.5));
            tutorProfile.setRatingCount(2);
            tutorProfile.setCreatedAt(OffsetDateTime.now(ZoneOffset.UTC).minusDays(8));
            tutorProfileRepository.save(tutorProfile);
            System.out.println("Seeded Tutor Profile for tutor@tutorfinder.com");
        }

        // 5. Seed Bookings & Payments for Stats Graphing
        if (bookingRepository.count() == 0) {
            // First Booking
            Booking booking1 = new Booking();
            booking1.setStudent(student);
            booking1.setTutor(tutor);
            booking1.setScheduleStart(OffsetDateTime.now(ZoneOffset.UTC).plusDays(2));
            booking1.setScheduleEnd(OffsetDateTime.now(ZoneOffset.UTC).plusDays(2).plusHours(2));
            booking1.setStatus("Accepted");
            booking1.setNotes("Need help with algebra.");
            booking1.setRequestedAt(OffsetDateTime.now(ZoneOffset.UTC).minusDays(5));
            booking1 = bookingRepository.save(booking1);

            // Payment for First Booking
            Payment payment1 = new Payment();
            payment1.setBooking(booking1);
            payment1.setStudent(student);
            payment1.setAmount(BigDecimal.valueOf(500000));
            payment1.setPaymentMethod("VNPay");
            payment1.setTransactionId("TXN_SEED_001");
            payment1.setStatus("Success");
            payment1.setPaymentDate(OffsetDateTime.now(ZoneOffset.UTC).minusDays(4));
            payment1.setCreatedAt(OffsetDateTime.now(ZoneOffset.UTC).minusDays(4));
            paymentRepository.save(payment1);

            // Second Booking (Last Month to show a chart line)
            Booking booking2 = new Booking();
            booking2.setStudent(student);
            booking2.setTutor(tutor);
            booking2.setScheduleStart(OffsetDateTime.now(ZoneOffset.UTC).minusMonths(1).plusDays(3));
            booking2.setScheduleEnd(OffsetDateTime.now(ZoneOffset.UTC).minusMonths(1).plusDays(3).plusHours(1));
            booking2.setStatus("Completed");
            booking2.setNotes("Introduction to coding.");
            booking2.setRequestedAt(OffsetDateTime.now(ZoneOffset.UTC).minusMonths(1).minusDays(2));
            booking2 = bookingRepository.save(booking2);

            // Payment for Second Booking
            Payment payment2 = new Payment();
            payment2.setBooking(booking2);
            payment2.setStudent(student);
            payment2.setAmount(BigDecimal.valueOf(250000));
            payment2.setPaymentMethod("VNPay");
            payment2.setTransactionId("TXN_SEED_002");
            payment2.setStatus("Success");
            payment2.setPaymentDate(OffsetDateTime.now(ZoneOffset.UTC).minusMonths(1));
            payment2.setCreatedAt(OffsetDateTime.now(ZoneOffset.UTC).minusMonths(1));
            paymentRepository.save(payment2);

            System.out.println("Seeded test Bookings and Payments for stats aggregation.");
        }
    }
}
