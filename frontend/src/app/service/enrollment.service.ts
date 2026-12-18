import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Enrollment } from '../models/enrollment.model';
import { PageResponse } from '../models/page-response.model';

@Injectable({ providedIn: 'root' })
export class EnrollmentService {
  apiUrl = 'http://localhost:8081/enrollment';
  constructor(private http: HttpClient) {}

  getEnrollments() { return this.http.get<Enrollment[]>(`${this.apiUrl}/get-enrollments`); }
  getEnrollmentById(id: number) { return this.http.get<Enrollment>(`${this.apiUrl}/get-enrollment-by-id/${id}`); }
  getEnrollmentsByPage(pageNumber: number, pageSize: number) {
    return this.http.get<PageResponse<Enrollment>>(`${this.apiUrl}/get-enrollments-pagination?pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }
  getUserEnrollments(userId: number, pageNumber: number, pageSize: number) {
    return this.http.get<PageResponse<Enrollment>>(`${this.apiUrl}/get-user-enrollments/${userId}?pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }
  createEnrollment(enrollment: Enrollment) { return this.http.post(`${this.apiUrl}/create`, enrollment); }
  updateEnrollment(id: number, enrollment: Enrollment) { return this.http.patch(`${this.apiUrl}/update-enrollment-by-id/${id}`, enrollment); }
  deleteEnrollment(id: number) { return this.http.delete(`${this.apiUrl}/delete-enrollment-by-id/${id}`); }
}
