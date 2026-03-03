package com.saulg.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.saulg.backend.model.User;

public interface UserRepository extends JpaRepository<User, Long> {
}