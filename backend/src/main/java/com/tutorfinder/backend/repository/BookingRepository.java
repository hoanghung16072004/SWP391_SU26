package com.tutorfinder.backend.repository;

import com.tutorfinder.backend.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Integer> {
    
    @Query("SELECT b FROM Booking b JOIN FETCH b.student JOIN FETCH b.tutor ORDER BY b.requestedAt DESC")
    List<Booking> findAllWithUsers();
}
