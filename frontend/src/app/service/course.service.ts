import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Course } from '../models/course.model';
import { PageResponse } from '../models/page-response.model';

@Injectable({ providedIn: 'root' })
export class CourseService {
  apiUrl = 'http://localhost:8081/course';
  constructor(private http: HttpClient) {}

  getCourses() { return this.http.get<Course[]>(`${this.apiUrl}/get-courses`); }
  getCourseById(id: number) { return this.http.get<Course>(`${this.apiUrl}/get-course-by-id/${id}`); }
  getCoursesByPage(pageNumber: number, pageSize: number) {
    return this.http.get<PageResponse<Course>>(`${this.apiUrl}/get-courses-pagination?pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }
  createCourse(course: Course) { return this.http.post(`${this.apiUrl}/create`, course); }
  updateCourse(id: number, course: Course) { return this.http.patch(`${this.apiUrl}/update-course-by-id/${id}`, course); }
  deleteCourse(id: number) { return this.http.delete(`${this.apiUrl}/delete-course-by-id/${id}`); }
}
