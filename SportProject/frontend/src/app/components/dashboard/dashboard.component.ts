import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { WorkoutService } from '../../services/workout.service';
import { AuthService } from '../../services/auth.service';
import { WorkoutLog } from '../../models/workout.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, DatePipe],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  recentLogs: WorkoutLog[] = [];
  totalWorkouts = 0;
  isLoading = true;

  constructor(
    private workoutService: WorkoutService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadRecentWorkouts();
  }

  loadRecentWorkouts(): void {
    this.workoutService.getWorkoutLogs({ limit: 5 }).subscribe({
      next: (logs) => {
        this.recentLogs = logs;
        this.totalWorkouts = logs.length;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading workouts:', err);
        this.isLoading = false;
      }
    });
  }

  logout(): void {
    this.authService.logout();
  }

  navigateTo(path: string): void {
    this.router.navigate([path]);
  }
}

