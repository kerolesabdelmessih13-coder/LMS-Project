import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../service/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const credentials = this.authService.getCredentials();

    if (credentials && request.url.startsWith('http://localhost:8081/')) {
      request = request.clone({
        setHeaders: { Authorization: 'Basic ' + credentials }
      });
    }

    return next.handle(request);
  }
}
