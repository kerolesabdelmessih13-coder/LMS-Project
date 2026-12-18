package com.bua.lms.service;


import com.bua.lms.model.Lesson;
import org.springframework.data.domain.Page;

import java.util.List;

public interface LessonService {
    public void createLesson(Lesson lesson);
    public List<Lesson> getLessons();
    public Lesson getLessonById(int id);
    public Page<Lesson> getLessonsByPage(int pageNumber,int pageSize);
    public Lesson updateLesson(int id, Lesson updatedLesson);
    public void deleteLesson(int id);
}