import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';
import { Role } from '../models/role.enum';
import { environment } from '../../../environments/environment';

export interface LoginPayload { correo: string; password: string; }
export interface AuthResponse { token: string; user: User; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = `${environment.apiUrl}/auth`;

  /** Estado de sesión reactivo (Angular 21 signals) */
  readonly currentUser = signal<User | null>(this.loadStoredUser());
  readonly isLoggedIn = signal<boolean>(!!this.loadStoredUser());

  constructor(private http: HttpClient, private router: Router) { }

  login(payload: LoginPayload): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.api}/login`, payload).pipe(
      tap(res => {
        if (typeof window !== 'undefined') {
          localStorage.setItem('sb_token', res.token);
          localStorage.setItem('sb_user', JSON.stringify(res.user));
        }
        this.currentUser.set(res.user);
        this.isLoggedIn.set(true);
      })
    );
  }

  logout(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('sb_token');
      localStorage.removeItem('sb_user');
    }
    this.currentUser.set(null);
    this.isLoggedIn.set(false);
    this.router.navigate(['/auth/login']);
  }

  forgotPassword(correo: string): Observable<void> {
    return this.http.post<void>(`${this.api}/forgot-password`, { correo });
  }

  resetPassword(token: string, newPassword: string): Observable<void> {
    return this.http.post<void>(`${this.api}/reset-password`, { token, newPassword });
  }

  changePassword(actual: string, nueva: string): Observable<void> {
    return this.http.post<void>(`${this.api}/change-password`, { actual, nueva });
  }

  hasRole(roles: String): boolean {
    const user = this.currentUser();
    return !!user && roles.includes(user.nombre);
  }

  getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('sb_token');
    }
    return null;
  }

  private loadStoredUser(): User | null {
    let raw;
    if (typeof window !== 'undefined') {
        raw = localStorage.getItem('sb_user');
        //return raw ? JSON.parse(raw) : null;
    }
    return null;
  }
}
