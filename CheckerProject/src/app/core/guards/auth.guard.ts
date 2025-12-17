/**
 * Guard для защиты маршрутов, требующих аутентификации
 * Проверяет статус аутентификации пользователя перед доступом к защищенным страницам
 */
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  }

  // Перенаправление на страницу входа, если пользователь не аутентифицирован
  router.navigate(['/auth/login']);
  return false;
}; 