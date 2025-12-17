import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WorkoutService } from '../../services/workout.service';
import { WorkoutLog } from '../../models/workout.model';

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './statistics.component.html',
  styleUrls: ['./statistics.component.css']
})
export class StatisticsComponent implements OnInit {
  logs: WorkoutLog[] = [];

  constructor(private workoutService: WorkoutService) {}

  ngOnInit(): void {
    this.loadStatistics();
  }

  loadStatistics(): void {
    this.workoutService.getWorkoutLogs().subscribe({
      next: (logs) => {
        this.logs = logs;
      }
    });
  }
}

