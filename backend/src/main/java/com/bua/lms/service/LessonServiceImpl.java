package com.bua.lms.service;

import com.bua.lms.model.Lesson;
import com.bua.lms.repository.LessonRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LessonServiceImpl implements LessonService{

    @Autowired
    private LessonRepository lessonRepository;

    @Override
    public void createLesson(Lesson lesson) {
        lessonRepository.save(lesson);
    }

    @Override
    public List<Lesson> getLessons() {
        return lessonRepository.findAll();
    }

    @Override
    public Lesson getLessonById(int id) {
        return lessonRepository.findById(id).get();
    }

    @Override
    public Page<Lesson> getLessonsByPage(int pageNumber,int pageSize) {

        Pageable pageable = PageRequest.of(pageNumber,pageSize);
        return lessonRepository.findAll(pageable);
    }

    @Override
    public Lesson updateLesson(int id, Lesson updatedLesson) {
        Lesson oldLesson=lessonRepository.findById(id).get();
        oldLesson.setLessonName(updatedLesson.getLessonName());
        oldLesson.setContent(updatedLesson.getContent());
        oldLesson.setCourseId(updatedLesson.getCourseId());

        lessonRepository.save(oldLesson);

        return oldLesson;
    }

    @Override
    public void deleteLesson(int id) {

        Lesson lesson=lessonRepository.findById(id).get();
        lessonRepository.delete(lesson);

    }

}