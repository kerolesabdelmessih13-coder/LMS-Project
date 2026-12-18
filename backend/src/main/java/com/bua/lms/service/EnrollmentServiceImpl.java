package com.bua.lms.service;

import com.bua.lms.model.Enrollment;
import com.bua.lms.repository.EnrollmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EnrollmentServiceImpl implements EnrollmentService{

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Override
    public void createEnrollment(Enrollment enrollment) {
        enrollmentRepository.save(enrollment);
    }

    @Override
    public List<Enrollment> getEnrollments() {
        return enrollmentRepository.findAll();
    }

    @Override
    public Enrollment getEnrollmentById(int id) {
        return enrollmentRepository.findById(id).get();
    }

    @Override
    public Page<Enrollment> getEnrollmentsByPage(int pageNumber,int pageSize) {

        Pageable pageable = PageRequest.of(pageNumber,pageSize);
        return enrollmentRepository.findAll(pageable);
    }

    @Override
    public Page<Enrollment> getUserEnrollmentsByUserId(int userId,int pageNumber,int pageSize) {

        Pageable pageable = PageRequest.of(pageNumber,pageSize);
        return enrollmentRepository.findByUserId(userId,pageable);
    }

    @Override
    public Enrollment updateEnrollment(int id, Enrollment updatedEnrollment) {
        Enrollment oldEnrollment=enrollmentRepository.findById(id).get();
        oldEnrollment.setUserId(updatedEnrollment.getUserId());
        oldEnrollment.setCourseId(updatedEnrollment.getCourseId());

        enrollmentRepository.save(oldEnrollment);

        return oldEnrollment;
    }

    @Override
    public void deleteEnrollment(int id) {

        Enrollment enrollment=enrollmentRepository.findById(id).get();
        enrollmentRepository.delete(enrollment);

    }

}