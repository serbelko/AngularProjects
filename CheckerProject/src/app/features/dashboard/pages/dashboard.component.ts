/**
 * Компонент главной страницы дашборда
 * Отображает ключевые метрики, графики и последнюю активность
 * Использует Chart.js для визуализации данных
 */
import { Component, OnInit, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { MatChipsModule } from '@angular/material/chips';
import { Chart, registerables } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule, 
    MatCardModule, 
    MatIconModule, 
    MatButtonModule,
    MatProgressBarModule,
    MatDividerModule,
    MatListModule,
    MatChipsModule
  ],
  template: `
    <div class="space-y-6">
      <!-- Карточки с метриками -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <mat-card class="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <mat-card-content class="p-6">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-lg font-semibold">Всего пользователей</h3>
                <p class="text-3xl font-bold">1,234</p>
                <p class="text-sm opacity-90">+12% с прошлого месяца</p>
              </div>
              <mat-icon class="text-2xl opacity-80">people</mat-icon>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="bg-gradient-to-r from-green-500 to-green-600 text-white">
          <mat-card-content class="p-6">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-lg font-semibold">Доход</h3>
                <p class="text-3xl font-bold">₽45,678</p>
                <p class="text-sm opacity-90">+8% с прошлого месяца</p>
              </div>
              <mat-icon class="text-2xl opacity-80">attach_money</mat-icon>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
          <mat-card-content class="p-6">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-lg font-semibold">Заказы</h3>
                <p class="text-3xl font-bold">567</p>
                <p class="text-sm opacity-90">+15% с прошлого месяца</p>
              </div>
              <mat-icon class="text-2xl opacity-80">shopping_cart</mat-icon>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
          <mat-card-content class="p-6">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-lg font-semibold">Рост</h3>
                <p class="text-3xl font-bold">+12.5%</p>
                <p class="text-sm opacity-90">+2% с прошлого месяца</p>
              </div>
              <mat-icon class="text-2xl opacity-80">trending_up</mat-icon>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <!-- Графики -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- График продаж -->
        <mat-card>
          <mat-card-header>
            <mat-card-title>Обзор продаж</mat-card-title>
            <mat-card-subtitle>Ежемесячная производительность продаж</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <canvas #salesChart width="400" height="200"></canvas>
          </mat-card-content>
        </mat-card>

        <!-- График роста пользователей -->
        <mat-card>
          <mat-card-header>
            <mat-card-title>Рост пользователей</mat-card-title>
            <mat-card-subtitle>Новые регистрации пользователей</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <canvas #usersChart width="400" height="200"></canvas>
          </mat-card-content>
        </mat-card>
      </div>

      <!-- Прогресс и активность -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Карточки прогресса -->
        <mat-card>
          <mat-card-header>
            <mat-card-title>Обзор прогресса</mat-card-title>
          </mat-card-header>
          <mat-card-content class="space-y-4">
            <div>
              <div class="flex justify-between text-sm mb-1">
                <span>Цель по продажам</span>
                <span>75%</span>
              </div>
              <mat-progress-bar mode="determinate" [value]="75" color="primary"></mat-progress-bar>
            </div>
            <div>
              <div class="flex justify-between text-sm mb-1">
                <span>Рост пользователей</span>
                <span>60%</span>
              </div>
              <mat-progress-bar mode="determinate" [value]="60" color="accent"></mat-progress-bar>
            </div>
            <div>
              <div class="flex justify-between text-sm mb-1">
                <span>Цель по доходу</span>
                <span>90%</span>
              </div>
              <mat-progress-bar mode="determinate" [value]="90" color="warn"></mat-progress-bar>
            </div>
          </mat-card-content>
        </mat-card>

        <!-- Последняя активность -->
        <mat-card>
          <mat-card-header>
            <mat-card-title>Последняя активность</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <mat-list>
              <mat-list-item>
                <mat-icon matListItemIcon class="text-green-500">person_add</mat-icon>
                <div matListItemTitle>Новый пользователь зарегистрирован</div>
                <div matListItemLine>Иван Иванов присоединился к платформе</div>
                <span class="text-xs text-gray-500">2 мин назад</span>
              </mat-list-item>
              <mat-divider></mat-divider>
              <mat-list-item>
                <mat-icon matListItemIcon class="text-blue-500">shopping_cart</mat-icon>
                <div matListItemTitle>Заказ выполнен</div>
                <div matListItemLine>Заказ #12345 был выполнен</div>
                <span class="text-xs text-gray-500">5 мин назад</span>
              </mat-list-item>
              <mat-divider></mat-divider>
              <mat-list-item>
                <mat-icon matListItemIcon class="text-yellow-500">payment</mat-icon>
                <div matListItemTitle>Платеж получен</div>
                <div matListItemLine>Обработан платеж на сумму ₽1,250</div>
                <span class="text-xs text-gray-500">10 мин назад</span>
              </mat-list-item>
            </mat-list>
          </mat-card-content>
        </mat-card>

        <!-- Быстрая статистика -->
        <mat-card>
          <mat-card-header>
            <mat-card-title>Быстрая статистика</mat-card-title>
          </mat-card-header>
          <mat-card-content class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-sm text-gray-600">Активные пользователи</span>
              <mat-chip color="primary" selected>1,234</mat-chip>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-sm text-gray-600">Всего заказов</span>
              <mat-chip color="accent" selected>567</mat-chip>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-sm text-gray-600">Доход</span>
              <mat-chip color="warn" selected>₽45,678</mat-chip>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-sm text-gray-600">Темп роста</span>
              <mat-chip color="primary" selected>+12.5%</mat-chip>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit, AfterViewInit {
  @ViewChild('salesChart', { static: false }) salesChartRef!: ElementRef;
  @ViewChild('usersChart', { static: false }) usersChartRef!: ElementRef;

  private salesChart: Chart | null = null;
  private usersChart: Chart | null = null;

  constructor() {
    Chart.register(...registerables);
  }

  ngOnInit(): void {
    // Инициализация компонента
    // Здесь можно загрузить данные с сервера
  }

  ngAfterViewInit(): void {
    // Инициализация графиков после отрисовки представления
    this.initCharts();
  }

  /**
   * Инициализация всех графиков
   */
  private initCharts(): void {
    this.initSalesChart();
    this.initUsersChart();
  }

  /**
   * Инициализация графика продаж
   * Использует Chart.js для отображения линейного графика
   */
  private initSalesChart(): void {
    const ctx = this.salesChartRef.nativeElement.getContext('2d');
    this.salesChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'Продажи',
          data: [12, 19, 3, 5, 2, 3],
          borderColor: 'rgb(59, 130, 246)',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
  }

  private initUsersChart(): void {
    const ctx = this.usersChartRef.nativeElement.getContext('2d');
    this.usersChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'Новые пользователи',
          data: [65, 59, 80, 81, 56, 55],
          backgroundColor: 'rgba(147, 51, 234, 0.8)',
          borderColor: 'rgb(147, 51, 234)',
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
  }
} 