package com.tutorfinder.backend.entity;

import jakarta.persistence.*;
import java.time.OffsetDateTime;

@Entity
@Table(name = "Bookings")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "BookingId")
    private Integer bookingId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "StudentId", nullable = false)
    private User student;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "TutorId", nullable = false)
    private User tutor;

    @Column(name = "CourseId")
    private Integer courseId;

    @Column(name = "ScheduleStart", nullable = false)
    private OffsetDateTime scheduleStart;

    @Column(name = "ScheduleEnd", nullable = false)
    private OffsetDateTime scheduleEnd;

    @Column(name = "Status", nullable = false, length = 50)
    private String status;

    @Column(name = "RequestedAt", nullable = false)
    private OffsetDateTime requestedAt;

    @Column(name = "UpdatedAt")
    private OffsetDateTime updatedAt;

    @Column(name = "Notes")
    private String notes;

    public Integer getBookingId() {
        return bookingId;
    }

    public void setBookingId(Integer bookingId) {
        this.bookingId = bookingId;
    }

    public User getStudent() {
        return student;
    }

    public void setStudent(User student) {
        this.student = student;
    }

    public User getTutor() {
        return tutor;
    }

    public void setTutor(User tutor) {
        this.tutor = tutor;
    }

    public Integer getCourseId() {
        return courseId;
    }

    public void setCourseId(Integer courseId) {
        this.courseId = courseId;
    }

    public OffsetDateTime getScheduleStart() {
        return scheduleStart;
    }

    public void setScheduleStart(OffsetDateTime scheduleStart) {
        this.scheduleStart = scheduleStart;
    }

    public OffsetDateTime getScheduleEnd() {
        return scheduleEnd;
    }

    public void setScheduleEnd(OffsetDateTime scheduleEnd) {
        this.scheduleEnd = scheduleEnd;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public OffsetDateTime getRequestedAt() {
        return requestedAt;
    }

    public void setRequestedAt(OffsetDateTime requestedAt) {
        this.requestedAt = requestedAt;
    }

    public OffsetDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(OffsetDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }
}
