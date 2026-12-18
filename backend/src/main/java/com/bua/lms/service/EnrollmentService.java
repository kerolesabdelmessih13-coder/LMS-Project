package com.bua.lms.service;


import com.bua.lms.model.Enrollment;
import org.springframework.data.domain.Page;

import java.util.List;

public interface EnrollmentService {
    public void createEnrollment(Enrollment enrollment);
    public List<Enrollment> getEnrollments();
    public Enrollment getEnrollmentById(int id);
    public Page<Enrollment> getEnrollmentsByPage(int pageNumber,int pageSize);
    public Page<Enrollment> getUserEnrollmentsByUserId(int userId,int pageNumber,int pageSize);
    public Enrollment updateEnrollment(int id, Enrollment updatedEnrollment);
    public void deleteEnrollment(int id);
}