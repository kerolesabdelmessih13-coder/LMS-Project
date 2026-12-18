import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private credentials: string | null = null;

  constructor(private http: HttpClient) {}

  login(username: string, password: string): void {
    this.credentials = btoa(`${username}:${password}`);
  }

  verifyCredentials(): Observable<unknown> {
    return this.http.get<unknown>('http://localhost:8081/course/get-courses');
  }

  getCredentials(): string | null {
    return this.credentials;
  }

  isAuthenticated(): boolean {
    return this.credentials !== null;
  }

  logout(): void {
    this.credentials = null;
  }
}
