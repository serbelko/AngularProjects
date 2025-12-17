import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';

/**
 * Компонент главной панели управления
 * Отображает статистику и основную информацию о системе
 */
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  constructor(private auth: AuthService) { }

  ngOnInit(): void {
  }

  /**
   * Выход пользователя из системы
   */
  OnUserLogout(){
    this.auth.logout();
  }
}
