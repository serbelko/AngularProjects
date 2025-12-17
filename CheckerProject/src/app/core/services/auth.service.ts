/**
 * Сервис аутентификации
 * Управляет состоянием пользователя, токенами и сессиями
 * Реализует mock логин для разработки и готов к интеграции с реальным API
 */
import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, throwError, catchError, tap, of } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { LoginRequest, LoginResponse, AuthUser } from '../models/auth.model';

// Типы ошибок аутентификации
export interface AuthError {
  message: string;
  code: string;
  details?: any;
}

export interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: AuthError | null;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser = signal<AuthUser | null>(null);
  private token = signal<string | null>(null);
  private isLoading = signal<boolean>(false);
  private error = signal<AuthError | null>(null);

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.initializeAuthState();
  }

  /**
   * Инициализация состояния аутентификации из localStorage
   * Восстанавливает сессию пользователя при перезагрузке страницы
   */
  private initializeAuthState(): void {
    try {
      const storedToken = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');
      
      if (storedToken && storedUser) {
        const user = this.parseStoredUser(storedUser);
        if (user && this.isValidToken(storedToken)) {
          this.token.set(storedToken);
          this.currentUser.set(user);
          console.log('AuthService: Сессия пользователя восстановлена');
        } else {
          this.clearStoredAuth();
        }
      }
    } catch (error) {
      console.error('AuthService: Ошибка инициализации состояния аутентификации:', error);
      this.clearStoredAuth();
    }
  }

  /**
   * Парсинг сохраненных данных пользователя с валидацией
   */
  private parseStoredUser(storedUser: string): AuthUser | null {
    try {
      const user = JSON.parse(storedUser);
      return this.validateUser(user) ? user : null;
    } catch (error) {
      console.error('AuthService: Ошибка парсинга сохраненного пользователя:', error);
      return null;
    }
  }

  /**
   * Валидация структуры объекта пользователя
   */
  private validateUser(user: any): user is AuthUser {
    return !!(user && 
           typeof user.id === 'number' &&
           typeof user.name === 'string' &&
           typeof user.email === 'string' &&
           typeof user.role === 'string' &&
           user.name.trim().length > 0 &&
           user.email.trim().length > 0);
  }

  /**
   * Валидация формата токена (базовая проверка)
   */
  private isValidToken(token: string): boolean {
    return !!(token && token.trim().length > 0);
  }

  /**
   * Очистка сохраненных данных аутентификации
   */
  private clearStoredAuth(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.token.set(null);
    this.currentUser.set(null);
  }

  /**
   * Безопасное сохранение данных аутентификации
   */
  private storeAuthData(token: string, user: AuthUser): void {
    try {
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
    } catch (error) {
      console.error('AuthService: Ошибка сохранения данных аутентификации:', error);
      throw new Error('Не удалось сохранить данные аутентификации');
    }
  }

  /**
   * Обработка HTTP ошибок
   * Преобразует HTTP ошибки в понятные сообщения для пользователя
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Произошла непредвиденная ошибка';
    let errorCode = 'UNKNOWN_ERROR';

    if (error.error instanceof ErrorEvent) {
      // Ошибка на стороне клиента
      errorMessage = error.error.message;
      errorCode = 'CLIENT_ERROR';
    } else {
      // Ошибка на стороне сервера
      switch (error.status) {
        case 401:
          errorMessage = 'Неверные учетные данные';
          errorCode = 'INVALID_CREDENTIALS';
          break;
        case 403:
          errorMessage = 'Доступ запрещен';
          errorCode = 'ACCESS_DENIED';
          break;
        case 404:
          errorMessage = 'Сервис аутентификации не найден';
          errorCode = 'SERVICE_NOT_FOUND';
          break;
        case 500:
          errorMessage = 'Ошибка сервера';
          errorCode = 'SERVER_ERROR';
          break;
        default:
          errorMessage = error.message || 'Ошибка сети';
          errorCode = 'NETWORK_ERROR';
      }
    }

    const authError: AuthError = {
      message: errorMessage,
      code: errorCode,
      details: error
    };

    this.error.set(authError);
    console.error('AuthService: Authentication error:', authError);
    
    return throwError(() => authError);
  }

  /**
   * Вход с учетными данными
   * Используется для реального API запроса
   */
  login(credentials: LoginRequest): Observable<LoginResponse> {
    if (!credentials || !credentials.email || !credentials.password) {
      const error: AuthError = {
        message: 'Email и пароль обязательны',
        code: 'INVALID_INPUT'
      };
      this.error.set(error);
      return throwError(() => error);
    }

    this.isLoading.set(true);
    this.error.set(null);

    return this.http.post<LoginResponse>(`${environment.apiUrl}/auth/login`, credentials)
      .pipe(
        tap(response => {
          if (!response || !response.user || !response.token) {
            throw new Error('Неверный ответ от сервера');
          }
          
          this.token.set(response.token);
          this.currentUser.set(response.user);
          this.storeAuthData(response.token, response.user);
          this.isLoading.set(false);
          console.log('AuthService: Пользователь успешно вошел в систему');
        }),
        catchError(error => {
          this.isLoading.set(false);
          return this.handleError(error);
        })
      );
  }

  /**
   * Mock логин для разработки
   * Имитирует успешный вход без реального API запроса
   * В продакшене должен быть заменен на реальный метод login()
   */
  mockLogin(email: string, password: string): Observable<LoginResponse> {
    if (!email || !password) {
      const error: AuthError = {
        message: 'Email и пароль обязательны',
        code: 'INVALID_INPUT'
      };
      this.error.set(error);
      return throwError(() => error);
    }

    this.isLoading.set(true);
    this.error.set(null);

    const mockResponse: LoginResponse = {
      user: {
        id: 1,
        name: 'Иван Иванов',
        email: email,
        role: 'admin',
        avatar: 'https://randomuser.me/api/portraits/men/56.jpg'
      },
      token: 'mock-jwt-token-' + Date.now()
    };

    return new Observable(observer => {
      setTimeout(() => {
        try {
          this.token.set(mockResponse.token);
          this.currentUser.set(mockResponse.user);
          this.storeAuthData(mockResponse.token, mockResponse.user);
          this.isLoading.set(false);
          console.log('AuthService: Mock логин выполнен успешно');
          observer.next(mockResponse);
          observer.complete();
        } catch (error) {
          this.isLoading.set(false);
          const authError: AuthError = {
            message: 'Ошибка mock логина',
            code: 'MOCK_LOGIN_ERROR',
            details: error
          };
          this.error.set(authError);
          observer.error(authError);
        }
      }, 1000);
    });
  }

  /**
   * Выход пользователя из системы
   */
  logout(): void {
    try {
      this.clearStoredAuth();
      this.isLoading.set(false);
      this.error.set(null);
      console.log('AuthService: Пользователь вышел из системы');
      this.router.navigate(['/auth/login']);
    } catch (error) {
      console.error('AuthService: Ошибка при выходе:', error);
      // Принудительная навигация даже при ошибке выхода
      this.router.navigate(['/auth/login']);
    }
  }

  /**
   * Проверка аутентификации пользователя
   */
  isAuthenticated(): boolean {
    const token = this.token();
    const user = this.currentUser();
    return !!(token && user && this.isValidToken(token));
  }

  /**
   * Получение текущего пользователя
   */
  getCurrentUser(): AuthUser | null {
    return this.currentUser();
  }

  /**
   * Получение текущего токена
   */
  getToken(): string | null {
    return this.token();
  }

  /**
   * Получение состояния загрузки
   */
  getLoadingState(): boolean {
    return this.isLoading();
  }

  /**
   * Получение текущей ошибки
   */
  getError(): AuthError | null {
    return this.error();
  }

  /**
   * Очистка текущей ошибки
   */
  clearError(): void {
    this.error.set(null);
  }

  /**
   * Получение полного состояния аутентификации
   */
  getAuthState(): AuthState {
    return {
      user: this.currentUser(),
      token: this.token(),
      isAuthenticated: this.isAuthenticated(),
      isLoading: this.isLoading(),
      error: this.error()
    };
  }

  /**
   * Обновление сессии пользователя
   * В реальном приложении здесь будет валидация токена на сервере
   */
  refreshSession(): Observable<boolean> {
    if (!this.isAuthenticated()) {
      return of(false);
    }

    // В реальном приложении здесь будет валидация токена с сервером
    // Пока просто возвращаем текущее состояние
    return of(this.isAuthenticated());
  }
} 