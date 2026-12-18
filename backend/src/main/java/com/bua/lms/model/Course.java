package com.bua.lms.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name="courses")
@Getter
@Setter


public class Course {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name="course_name")
    private String courseName;

    @Column(name="description")
    private String description;

    @Column(name="instructor")
    private String instructor;

}
