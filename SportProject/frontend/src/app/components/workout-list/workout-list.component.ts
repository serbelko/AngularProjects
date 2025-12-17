import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { WorkoutService } from '../../services/workout.service';
import { Workout } from '../../models/workout.model';

@Component({
  selector: 'app-workout-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './workout-list.component.html',
  styleUrls: ['./workout-list.component.css']
})
export class WorkoutListComponent implements OnInit {
  workouts: Workout[] = [];
  isLoading = true;
  filterType = '';
  filterDifficulty = '';

  constructor(
    private workoutService: WorkoutService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadWorkouts();
  }

  loadWorkouts(): void {
    this.isLoading = true;
    const params: any = {};
    if (this.filterType) params.workout_type = this.filterType;
    if (this.filterDifficulty) params.difficulty = this.filterDifficulty;

    this.workoutService.getWorkouts(params).subscribe({
      next: (workouts) => {
        this.workouts = workouts;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading workouts:', err);
        this.isLoading = false;
      }
    });
  }

  viewWorkout(id: number): void {
    this.router.navigate(['/workouts', id]);
  }
}

