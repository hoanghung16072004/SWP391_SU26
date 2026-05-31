package com.tutorfinder.backend.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.OffsetDateTime;

@Entity
@Table(name = "TutorProfiles")
public class TutorProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "TutorProfileId")
    private Integer tutorProfileId;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "TutorId", nullable = false)
    private User tutor;

    @Column(name = "Bio")
    private String bio;

    @Column(name = "Experience", length = 500)
    private String experience;

    @Column(name = "Subjects", length = 500)
    private String subjects;

    @Column(name = "PricePerHour")
    private BigDecimal pricePerHour;

    @Column(name = "VerificationStatus", nullable = false, length = 50)
    private String verificationStatus; // Pending, Verified, Rejected

    @Column(name = "TeachingMethod", length = 100)
    private String teachingMethod;

    @Column(name = "Location", length = 200)
    private String location;

    @Column(name = "RatingAverage")
    private BigDecimal ratingAverage;

    @Column(name = "RatingCount", nullable = false)
    private Integer ratingCount = 0;

    @Column(name = "CreatedAt", nullable = false)
    private OffsetDateTime createdAt;

    @Column(name = "UpdatedAt")
    private OffsetDateTime updatedAt;

    public Integer getTutorProfileId() {
        return tutorProfileId;
    }

    public void setTutorProfileId(Integer tutorProfileId) {
        this.tutorProfileId = tutorProfileId;
    }

    public User getTutor() {
        return tutor;
    }

    public void setTutor(User tutor) {
        this.tutor = tutor;
    }

    public String getBio() {
        return bio;
    }

    public void setBio(String bio) {
        this.bio = bio;
    }

    public String getExperience() {
        return experience;
    }

    public void setExperience(String experience) {
        this.experience = experience;
    }

    public String getSubjects() {
        return subjects;
    }

    public void setSubjects(String subjects) {
        this.subjects = subjects;
    }

    public BigDecimal getPricePerHour() {
        return pricePerHour;
    }

    public void setPricePerHour(BigDecimal pricePerHour) {
        this.pricePerHour = pricePerHour;
    }

    public String getVerificationStatus() {
        return verificationStatus;
    }

    public void setVerificationStatus(String verificationStatus) {
        this.verificationStatus = verificationStatus;
    }

    public String getTeachingMethod() {
        return teachingMethod;
    }

    public void setTeachingMethod(String teachingMethod) {
        this.teachingMethod = teachingMethod;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public BigDecimal getRatingAverage() {
        return ratingAverage;
    }

    public void setRatingAverage(BigDecimal ratingAverage) {
        this.ratingAverage = ratingAverage;
    }

    public Integer getRatingCount() {
        return ratingCount;
    }

    public void setRatingCount(Integer ratingCount) {
        this.ratingCount = ratingCount;
    }

    public OffsetDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(OffsetDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public OffsetDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(OffsetDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
