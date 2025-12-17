import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { WorkoutService } from '../../services/workout.service';
import { WorkoutLogCreate, ExerciseLog } from '../../models/workout.model';

@Component({
  selector: 'app-workout-log',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './workout-log.component.html',
  styleUrls: ['./workout-log.component.css']
})
export class WorkoutLogComponent {
  log: WorkoutLogCreate = {
    exercise_logs: []
  };

  constructor(
    private workoutService: WorkoutService,
    private router: Router
  ) {}

  addExercise(): void {
    this.log.exercise_logs.push({
      exercise_id: 0,
      sets: 0
    });
  }

  saveLog(): void {
    this.workoutService.createWorkoutLog(this.log).subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        console.error('Error saving log:', err);
      }
    });
  }
}

