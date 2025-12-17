import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ApiService } from './api.service';
import { User, UserCreate, LoginRequest, Token } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private api: ApiService,
    private router: Router
  ) {
    this.loadCurrentUser();
  }

  register(user: UserCreate): Observable<User> {
    return this.api.post<User>('/auth/register', user);
  }

  login(credentials: LoginRequest): Observable<Token> {
    // FastAPI OAuth2PasswordRequestForm expects form-urlencoded
    const body = new URLSearchParams();
    body.set('username', credentials.username);
    body.set('password', credentials.password);
    
    return this.api.post<Token>('/auth/token', body.toString(), 'application/x-www-form-urlencoded').pipe(
      tap(token => {
        localStorage.setItem('access_token', token.access_token);
        this.loadCurrentUser();
      })
    );
  }

  logout(): void {
    localStorage.removeItem('access_token');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  getCurrentUser(): Observable<User> {
    return this.api.get<User>('/auth/me');
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('access_token');
  }

  private loadCurrentUser(): void {
    if (this.isAuthenticated()) {
      this.getCurrentUser().subscribe({
        next: user => this.currentUserSubject.next(user),
        error: () => this.logout()
      });
    }
  }
}

