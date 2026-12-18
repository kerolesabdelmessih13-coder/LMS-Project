package com.bua.lms.repository;

import com.bua.lms.model.Enrollment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EnrollmentRepository extends JpaRepository<Enrollment,Integer> {
    public Page<Enrollment> findByUserId(int userId,Pageable pageable);

}