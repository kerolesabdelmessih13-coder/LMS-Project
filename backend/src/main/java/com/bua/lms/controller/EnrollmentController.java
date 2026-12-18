package com.bua.lms.controller;

import com.bua.lms.model.Enrollment;
import com.bua.lms.service.EnrollmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/enrollment")
public class EnrollmentController {

    @Autowired
    private EnrollmentService enrollmentService;

    @PostMapping("/create")
    public ResponseEntity<Void> createEnrollment(@RequestBody Enrollment enrollment){
        enrollmentService.createEnrollment(enrollment);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @GetMapping("/get-enrollments")
    public List<Enrollment> getEnrollments(){
        return enrollmentService.getEnrollments();
    }

    @GetMapping("/get-enrollment-by-id/{id}")
    public Enrollment getEnrollmentById(@PathVariable int id){
        Enrollment enrollment=enrollmentService.getEnrollmentById(id);
        return enrollment;
    }

    @GetMapping("/get-enrollment")
    public Enrollment getEnrollment(@RequestParam int id){
        Enrollment enrollment=enrollmentService.getEnrollmentById(id);
        return enrollment;
    }

    @GetMapping("/get-enrollments-pagination")
    public Page<Enrollment> getEnrollmentsByPage(@RequestParam(defaultValue = "0") int pageNumber,
                                                 @RequestParam(defaultValue = "5") int pageSize
    ){
        return enrollmentService.getEnrollmentsByPage(pageNumber,pageSize);
    }

    @GetMapping("/get-user-enrollments/{userId}")
    public Page<Enrollment> getUserEnrollments(@PathVariable int userId,
                                               @RequestParam(defaultValue = "0") int pageNumber,
                                               @RequestParam(defaultValue = "5") int pageSize
    ){
        return enrollmentService.getUserEnrollmentsByUserId(userId,pageNumber,pageSize);
    }

    @PatchMapping("/update-enrollment-by-id/{id}")
    public Enrollment updateEnrollment(@PathVariable int id, @RequestBody Enrollment updatedEnrollment){
        return enrollmentService.updateEnrollment(id,updatedEnrollment);
    }

    @DeleteMapping("/delete-enrollment-by-id/{id}")
    public ResponseEntity<Void> deleteEnrollmentById(@PathVariable int id){
        enrollmentService.deleteEnrollment(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }

}