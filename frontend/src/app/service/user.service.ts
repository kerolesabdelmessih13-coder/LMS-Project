import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../models/user.model';
import { PageResponse } from '../models/page-response.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  apiUrl = 'http://localhost:8081/user';
  constructor(private http: HttpClient) {}

  getUsers() { return this.http.get<User[]>(`${this.apiUrl}/get-users`); }
  getUserById(id: number) { return this.http.get<User>(`${this.apiUrl}/get-user-by-id/${id}`); }
  getUsersByPage(pageNumber: number, pageSize: number) {
    return this.http.get<PageResponse<User>>(`${this.apiUrl}/get-users-pagination?pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }
  createUser(user: User) { return this.http.post(`${this.apiUrl}/create`, user); }
  updateUser(id: number, user: User) { return this.http.patch(`${this.apiUrl}/update-user-by-id/${id}`, user); }
  deleteUser(id: number) { return this.http.delete(`${this.apiUrl}/delete-user-by-id/${id}`); }
}
