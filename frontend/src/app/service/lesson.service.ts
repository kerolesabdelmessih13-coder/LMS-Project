import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Lesson } from '../models/lesson.model';
import { PageResponse } from '../models/page-response.model';

@Injectable({ providedIn: 'root' })
export class LessonService {
  apiUrl = 'http://localhost:8081/lesson';
  constructor(private http: HttpClient) {}

  getLessons() { return this.http.get<Lesson[]>(`${this.apiUrl}/get-lessons`); }
  getLessonById(id: number) { return this.http.get<Lesson>(`${this.apiUrl}/get-lesson-by-id/${id}`); }
  getLessonsByPage(pageNumber: number, pageSize: number) {
    return this.http.get<PageResponse<Lesson>>(`${this.apiUrl}/get-lessons-pagination?pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }
  createLesson(lesson: Lesson) { return this.http.post(`${this.apiUrl}/create`, lesson); }
  updateLesson(id: number, lesson: Lesson) { return this.http.patch(`${this.apiUrl}/update-lesson-by-id/${id}`, lesson); }
  deleteLesson(id: number) { return this.http.delete(`${this.apiUrl}/delete-lesson-by-id/${id}`); }
}
