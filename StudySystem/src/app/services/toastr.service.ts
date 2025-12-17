import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class ToastService {

  constructor(private ToastrService: ToastrService) { }

  // Уведомления для компонентов авторизации и регистрации

  showLoginSucces(){
    this.ToastrService.success('Вход выполнен успешно');
  }

  showLoginError(){
    this.ToastrService.error('Неверный email или пароль');
  }

  showLoginInfo(){
    this.ToastrService.info('Пожалуйста, подтвердите ваш email.');
  }

  showRegistrationSucces(){
    this.ToastrService.success('Регистрация прошла успешно');
  }

  showRegistrationWarning(){
    this.ToastrService.warning('Данный email уже используется другим аккаунтом.');
  }
  showUserLoggedOutInfo(){
    this.ToastrService.info('Вы успешно вышли из системы.');
  }
  showForgotPasswordInfo(){
    this.ToastrService.info('Ссылка для восстановления пароля отправлена на ваш email. Пожалуйста, проверьте почту.');
  }
  showForgotPasswordError(){
    this.ToastrService.error('Произошла ошибка. Не удалось отправить письмо на ваш email.');
  }

  // Уведомления для компонента добавления студента
  showAddStudentWarning(){
    this.ToastrService.warning('Пожалуйста, заполните все поля формы.');
  }

  // Уведомления для компонента списка студентов
  showStudentDeleteSucces(){
    this.ToastrService.success('Студент успешно удален.');
  }

  showStudentAddSucces(){
    this.ToastrService.success('Студент успешно добавлен.');
  }
}
