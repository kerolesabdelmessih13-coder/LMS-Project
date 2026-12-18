package com.bua.lms.controller;

import com.bua.lms.model.Course;
import com.bua.lms.service.CourseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/course")
public class CourseController {

    @Autowired
    private CourseService courseService;

    @PostMapping("/create")
    public ResponseEntity<Void> createCourse(@RequestBody Course course){
        courseService.createCourse(course);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @GetMapping("/get-courses")
    public List<Course> getCourses(){
        return courseService.getCourses();
    }

    @GetMapping("/get-course-by-id/{id}")
    public Course getCourseById(@PathVariable int id){
        Course course=courseService.getCourseById(id);
        return course;
    }

    @GetMapping("/get-course")
    public Course getCourse(@RequestParam int id){
        Course course=courseService.getCourseById(id);
        return course;
    }

    @GetMapping("/get-courses-pagination")
    public Page<Course> getCoursesByPage(@RequestParam(defaultValue = "0") int pageNumber,
                                         @RequestParam(defaultValue = "5") int pageSize
    ){
        return courseService.getCoursesByPage(pageNumber,pageSize);
    }

    @PatchMapping("/update-course-by-id/{id}")
    public Course updateCourse(@PathVariable int id, @RequestBody Course updatedCourse){
        return courseService.updateCourse(id,updatedCourse);
    }

    @DeleteMapping("/delete-course-by-id/{id}")
    public ResponseEntity<Void> deleteCourseById(@PathVariable int id){
        courseService.deleteCourse(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }

}