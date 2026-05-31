package com.tutorfinder.backend.repository;

import com.tutorfinder.backend.entity.User;
import com.tutorfinder.backend.entity.RoleType;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Integer> {
    Optional<User> findByEmail(String email);
    long countByRole(RoleType role);
}
