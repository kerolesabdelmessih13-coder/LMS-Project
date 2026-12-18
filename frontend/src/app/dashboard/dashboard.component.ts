import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';
import { CourseService } from '../service/course.service';
import { LessonService } from '../service/lesson.service';
import { EnrollmentService } from '../service/enrollment.service';
import { UserService } from '../service/user.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  courseCount = 0;
  lessonCount = 0;
  enrollmentCount = 0;
  userCount = 0;
  loading = true;
  errorMessage = '';

  constructor(
    private courseService: CourseService,
    private lessonService: LessonService,
    private enrollmentService: EnrollmentService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.loadSummary();
  }

  loadSummary(): void {
    this.loading = true;
    this.errorMessage = '';
    forkJoin({
      courses: this.courseService.getCourses(),
      lessons: this.lessonService.getLessons(),
      enrollments: this.enrollmentService.getEnrollments(),
      users: this.userService.getUsers()
    }).subscribe({
      next: data => {
        this.courseCount = data.courses.length;
        this.lessonCount = data.lessons.length;
        this.enrollmentCount = data.enrollments.length;
        this.userCount = data.users.length;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Could not load the dashboard summary. Check that the backend is running and your account can access all sections.';
        this.loading = false;
      }
    });
  }
}
