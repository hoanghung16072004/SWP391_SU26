package com.tutorfinder.backend.repository;

import com.tutorfinder.backend.entity.JobPost;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface JobPostRepository extends JpaRepository<JobPost, Integer> {
    
    @Query("SELECT j FROM JobPost j JOIN FETCH j.student WHERE j.status = :status ORDER BY j.createdAt DESC")
    List<JobPost> findByStatus(String status);

    @Query("SELECT j FROM JobPost j JOIN FETCH j.student ORDER BY j.createdAt DESC")
    List<JobPost> findAllWithStudent();
}
