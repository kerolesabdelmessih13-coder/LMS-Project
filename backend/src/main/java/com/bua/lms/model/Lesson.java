package com.bua.lms.model;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name="lessons")
@Setter
@Getter

public class Lesson {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name="lesson_name")
    private String lessonName;

    @Column(name="content")
    private String content;

    @Column(name="course_id")
    private String courseId;
}
