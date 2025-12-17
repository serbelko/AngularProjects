import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';

/**
 * Компонент регистрации нового пользователя
 * Позволяет создать новый аккаунт в системе
 */
@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  email : string = '';
  password : string = '';

  constructor(private auth : AuthService) { }

  ngOnInit(): void {
  }

  /**
   * Обработка регистрации нового пользователя
   * Валидирует поля формы и вызывает сервис регистрации
   */
  OnUserRegister() {

    if(this.email == '') {
      alert('Пожалуйста, введите email');
      return;
    }

    if(this.password == '') {
      alert('Пожалуйста, введите пароль');
      return;
    }

    this.auth.register(this.email,this.password);

    this.email = '';
    this.password = '';

  }

}

