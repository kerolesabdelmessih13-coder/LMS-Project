package com.bua.lms.service;


import com.bua.lms.model.Course;
import org.springframework.data.domain.Page;

import java.util.List;

public interface CourseService {
    public void createCourse(Course course);
    public List<Course> getCourses();
    public Course getCourseById(int id);
    public Page<Course> getCoursesByPage(int pageNumber,int pageSize);
    public Course updateCourse(int id, Course updatedCourse);
    public void deleteCourse(int id);
}