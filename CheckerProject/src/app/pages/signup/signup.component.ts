/**
 * Компонент страницы регистрации
 * Реализует форму создания нового аккаунта с валидацией
 */
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AutoFocusDirective } from '../../shared/directives/auto-focus.directive';
import { CapitalizePipe } from '../../shared/pipes/capitalize.pipe';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    AutoFocusDirective,
    CapitalizePipe
  ],
  template: `
    <div class="space-y-6">
      <div>
        <h2 class="text-center text-3xl font-extrabold text-gray-900">
          Создание аккаунта
        </h2>
        <p class="mt-2 text-center text-sm text-gray-600">
          Или
          <a routerLink="/auth/login" class="font-medium text-primary-600 hover:text-primary-500">
            войдите в существующий аккаунт
          </a>
        </p>
      </div>
      
      <form [formGroup]="signupForm" (ngSubmit)="onSubmit()" class="space-y-6">
        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Полное имя</mat-label>
          <input matInput type="text" formControlName="name" required autocomplete="name" appAutoFocus>
          <mat-error *ngIf="signupForm.get('name')?.hasError('required')">Полное имя обязательно</mat-error>
          <mat-error *ngIf="signupForm.get('name')?.hasError('minlength')">Имя должно содержать минимум 2 символа</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Email адрес</mat-label>
          <input matInput type="email" formControlName="email" required autocomplete="email">
          <mat-error *ngIf="signupForm.get('email')?.hasError('required')">Email обязателен</mat-error>
          <mat-error *ngIf="signupForm.get('email')?.hasError('email')">Введите корректный email адрес</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Пароль</mat-label>
          <input matInput type="password" formControlName="password" required autocomplete="new-password">
          <mat-error *ngIf="signupForm.get('password')?.hasError('required')">Пароль обязателен</mat-error>
          <mat-error *ngIf="signupForm.get('password')?.hasError('minlength')">Пароль должен содержать минимум 6 символов</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Подтвердите пароль</mat-label>
          <input matInput type="password" formControlName="confirmPassword" required autocomplete="new-password">
          <mat-error *ngIf="signupForm.get('confirmPassword')?.hasError('required')">Подтверждение пароля обязательно</mat-error>
          <mat-error *ngIf="signupForm.hasError('passwordMismatch')">Пароли не совпадают</mat-error>
        </mat-form-field>

        <button 
          mat-raised-button 
          color="primary" 
          type="submit"
          class="w-full"
          [disabled]="signupForm.invalid || loading()"
        >
          <mat-icon *ngIf="loading()" class="animate-spin mr-2">refresh</mat-icon>
          Создать аккаунт
        </button>
      </form>
    </div>
  `
})
export class SignupComponent {
  signupForm: FormGroup;
  loading = signal(false);

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.signupForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  /**
   * Валидатор для проверки совпадения паролей
   * Проверяет, что пароль и подтверждение пароля совпадают
   */
  passwordMatchValidator(group: FormGroup) {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordMismatch: true };
  }

  /**
   * Обработчик отправки формы регистрации
   * В продакшене здесь будет реальный API запрос
   */
  onSubmit(): void {
    if (this.signupForm.valid) {
      this.loading.set(true);

      // Mock регистрация для разработки
      // В реальном приложении здесь будет запрос к API
      setTimeout(() => {
        this.loading.set(false);
        this.router.navigate(['/auth/login']);
      }, 1000);
    }
  }

  /**
   * Проверяет валидность поля формы
   */
  isFieldInvalid(fieldName: string): boolean {
    const field = this.signupForm.get(fieldName);
    return field ? field.invalid && (field.dirty || field.touched) : false;
  }
} 