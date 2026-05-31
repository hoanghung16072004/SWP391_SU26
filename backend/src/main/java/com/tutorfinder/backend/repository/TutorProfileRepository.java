package com.tutorfinder.backend.repository;

import com.tutorfinder.backend.entity.TutorProfile;
import com.tutorfinder.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
import java.util.Optional;

public interface TutorProfileRepository extends JpaRepository<TutorProfile, Integer> {
    
    Optional<TutorProfile> findByTutor(User tutor);

    @Query("SELECT tp FROM TutorProfile tp JOIN FETCH tp.tutor WHERE tp.tutor.userId = :userId")
    Optional<TutorProfile> findByTutorUserId(Integer userId);

    @Query("SELECT tp FROM TutorProfile tp JOIN FETCH tp.tutor WHERE tp.verificationStatus = :status")
    List<TutorProfile> findByVerificationStatus(String status);

    @Query("SELECT tp FROM TutorProfile tp JOIN FETCH tp.tutor")
    List<TutorProfile> findAllWithTutor();
}
