package com.bua.lms.controller;

import com.bua.lms.model.Lesson;
import com.bua.lms.service.LessonService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/lesson")
public class LessonController {

    @Autowired
    private LessonService lessonService;

    @PostMapping("/create")
    public ResponseEntity<Void> createLesson(@RequestBody Lesson lesson){
        lessonService.createLesson(lesson);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @GetMapping("/get-lessons")
    public List<Lesson> getLessons(){
        return lessonService.getLessons();
    }

    @GetMapping("/get-lesson-by-id/{id}")
    public Lesson getLessonById(@PathVariable int id){
        Lesson lesson=lessonService.getLessonById(id);
        return lesson;
    }

    @GetMapping("/get-lesson")
    public Lesson getLesson(@RequestParam int id){
        Lesson lesson=lessonService.getLessonById(id);
        return lesson;
    }

    @GetMapping("/get-lessons-pagination")
    public Page<Lesson> getLessonsByPage(@RequestParam(defaultValue = "0") int pageNumber,
                                         @RequestParam(defaultValue = "5") int pageSize
    ){
        return lessonService.getLessonsByPage(pageNumber,pageSize);
    }

    @PatchMapping("/update-lesson-by-id/{id}")
    public Lesson updateLesson(@PathVariable int id, @RequestBody Lesson updatedLesson){
        return lessonService.updateLesson(id,updatedLesson);
    }

    @DeleteMapping("/delete-lesson-by-id/{id}")
    public ResponseEntity<Void> deleteLessonById(@PathVariable int id){
        lessonService.deleteLesson(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }

}