import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';

/**
 * Компонент авторизации пользователя
 * Обеспечивает вход в систему через email/password или Google аккаунт
 */
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  email : string = '';
  password : string = '';

  constructor(private auth : AuthService) { }

  ngOnInit(): void {
  }

  /**
   * Обработка входа пользователя в систему
   * Валидирует поля формы и вызывает сервис авторизации
   */
  OnUserLogin(){
    if (this.email == ''){
      alert('Пожалуйста, введите ваш email');
      return;
    }

    if (this.password == ''){
      alert('Пожалуйста, введите ваш пароль');
      return;
    }

    this.auth.login(this.email, this.password);

    this.email = '';
    this.password = '';
  }

  /**
   * Вход через Google аккаунт
   */
  OnSignInWithGoogle(){
    this.auth.googleSignIn();
  }
}
