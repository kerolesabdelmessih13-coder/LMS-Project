import { Component, OnInit } from '@angular/core';
import { Course } from '../models/course.model';
import { CourseService } from '../service/course.service';

@Component({ selector: 'app-course', templateUrl: './course.component.html', styleUrls: ['./course.component.css'] })
export class CourseComponent implements OnInit {
  listOfCourses: Course[] = [];
  newCourse: Course = this.emptyCourse();
  selectedCourse: Course = this.emptyCourse();
  editing = false;
  searchId = '';
  loading = false;
  isPaginated = false;
  pageNumber = 0;
  pageSize = 5;
  totalPages = 0;
  errorMessage = '';
  successMessage = '';

  constructor(private courseService: CourseService) {}

  ngOnInit(): void { this.getCourseData(); }

  emptyCourse(): Course { return { id: 0, courseName: '', description: '', instructor: '' }; }

  getCourseData(): void {
    this.loading = true; this.errorMessage = '';
    this.courseService.getCourses().subscribe({
      next: data => { this.listOfCourses = data; this.isPaginated = false; this.pageNumber = 0; this.totalPages = Math.ceil(data.length / this.pageSize); this.loading = false; },
      error: () => { this.loading = false; this.errorMessage = 'Unable to load courses. Check the API connection.'; }
    });
  }

  createCourse(course: Course): void {
    this.errorMessage = ''; this.successMessage = '';
    if (!course.courseName.trim() || !course.description.trim() || !course.instructor.trim()) { this.errorMessage = 'Complete all course fields before saving.'; return; }
    this.courseService.createCourse(course).subscribe({
      next: () => { this.successMessage = 'Course created successfully.'; this.newCourse = this.emptyCourse(); this.refreshData(); },
      error: () => { this.errorMessage = 'Course could not be created.'; }
    });
  }

  selectCourse(course: Course): void { this.selectedCourse = { ...course }; this.editing = true; this.successMessage = ''; this.errorMessage = ''; }

  updateCourse(id: number, course: Course): void {
    this.errorMessage = ''; this.successMessage = '';
    if (!course.courseName.trim() || !course.description.trim() || !course.instructor.trim()) { this.errorMessage = 'Complete all course fields before updating.'; return; }
    this.courseService.updateCourse(id, course).subscribe({
      next: () => { this.successMessage = 'Course updated successfully.'; this.editing = false; this.selectedCourse = this.emptyCourse(); this.refreshData(); },
      error: () => { this.errorMessage = 'Course could not be updated.'; }
    });
  }

  cancelEdit(): void { this.editing = false; this.selectedCourse = this.emptyCourse(); }

  deleteCourse(id: number): void {
    if (!window.confirm(`Delete course ${id}? This action cannot be undone.`)) return;
    this.errorMessage = ''; this.successMessage = '';
    this.courseService.deleteCourse(id).subscribe({
      next: () => { this.successMessage = 'Course deleted successfully.'; this.refreshData(); },
      error: () => { this.errorMessage = 'Course could not be deleted. It may be linked to lessons or enrollments.'; }
    });
  }

  findCourseById(): void {
    const id = Number(this.searchId);
    if (!id || id < 1) { this.errorMessage = 'Enter a valid course ID.'; return; }
    this.loading = true; this.errorMessage = ''; this.successMessage = '';
    this.courseService.getCourseById(id).subscribe({
      next: course => { this.listOfCourses = [course]; this.isPaginated = false; this.totalPages = 1; this.loading = false; },
      error: () => { this.listOfCourses = []; this.loading = false; this.errorMessage = `Course ${id} was not found.`; }
    });
  }

  loadPage(page: number): void {
    if (page < 0 || (this.totalPages > 0 && page >= this.totalPages)) return;
    this.loading = true; this.errorMessage = '';
    this.courseService.getCoursesByPage(page, this.pageSize).subscribe({
      next: result => { this.listOfCourses = result.content; this.pageNumber = result.number; this.totalPages = result.totalPages; this.isPaginated = true; this.loading = false; },
      error: () => { this.loading = false; this.errorMessage = 'Course pagination is unavailable.'; }
    });
  }

  refreshData(): void { if (this.isPaginated) this.loadPage(this.pageNumber); else this.getCourseData(); }
  showAllCourses(): void { this.searchId = ''; this.getCourseData(); }
}
