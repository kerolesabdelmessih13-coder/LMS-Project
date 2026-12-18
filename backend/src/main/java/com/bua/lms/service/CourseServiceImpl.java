package com.bua.lms.service;

import com.bua.lms.model.Course;
import com.bua.lms.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseServiceImpl implements CourseService{

    @Autowired
    private CourseRepository courseRepository;

    @Override
    public void createCourse(Course course) {
        courseRepository.save(course);
    }

    @Override
    public List<Course> getCourses() {
        return courseRepository.findAll();
    }

    @Override
    public Course getCourseById(int id) {
        return courseRepository.findById(id).get();
    }

    @Override
    public Page<Course> getCoursesByPage(int pageNumber,int pageSize) {

        Pageable pageable = PageRequest.of(pageNumber,pageSize);
        return courseRepository.findAll(pageable);
    }

    @Override
    public Course updateCourse(int id, Course updatedCourse) {
        Course oldCourse=courseRepository.findById(id).get();
        oldCourse.setCourseName(updatedCourse.getCourseName());
        oldCourse.setDescription(updatedCourse.getDescription());
        oldCourse.setInstructor(updatedCourse.getInstructor());

        courseRepository.save(oldCourse);

        return oldCourse;
    }

    @Override
    public void deleteCourse(int id) {

        Course course=courseRepository.findById(id).get();
        courseRepository.delete(course);

    }

}