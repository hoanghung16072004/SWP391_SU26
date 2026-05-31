package com.tutorfinder.backend.repository;

import com.tutorfinder.backend.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.math.BigDecimal;
import java.util.List;

public interface PaymentRepository extends JpaRepository<Payment, Integer> {
    
    @Query("SELECT COALESCE(SUM(p.amount), 0) FROM Payment p WHERE p.status = 'Success'")
    BigDecimal calculateTotalRevenue();

    @Query(value = "SELECT CONVERT(VARCHAR(7), CreatedAt, 120) as month, SUM(Amount) as total " +
                   "FROM Payments WHERE Status = 'Success' " +
                   "GROUP BY CONVERT(VARCHAR(7), CreatedAt, 120) " +
                   "ORDER BY month ASC", nativeQuery = true)
    List<Object[]> getMonthlyRevenueStats();
}
