import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  email = '';
  username = '';
  password = '';
  fullName = '';
  error = '';
  isLoading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  register(): void {
    if (!this.email || !this.username || !this.password) {
      this.error = 'Заполните все обязательные поля';
      return;
    }

    this.isLoading = true;
    this.error = '';

    this.authService.register({
      email: this.email,
      username: this.username,
      password: this.password,
      full_name: this.fullName || undefined
    }).subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.error = err.error?.detail || 'Ошибка регистрации';
        this.isLoading = false;
      }
    });
  }
}

