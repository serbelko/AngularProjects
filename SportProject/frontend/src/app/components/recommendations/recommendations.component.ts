import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { WorkoutService } from '../../services/workout.service';
import { RecommendationResponse } from '../../models/recommendation.model';

@Component({
  selector: 'app-recommendations',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './recommendations.component.html',
  styleUrls: ['./recommendations.component.css']
})
export class RecommendationsComponent implements OnInit {
  recommendations: RecommendationResponse | null = null;
  isLoading = true;

  constructor(
    private workoutService: WorkoutService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadRecommendations();
  }

  loadRecommendations(): void {
    this.workoutService.getRecommendations(10).subscribe({
      next: (data) => {
        this.recommendations = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading recommendations:', err);
        this.isLoading = false;
      }
    });
  }

  viewWorkout(id: number): void {
    this.router.navigate(['/workouts', id]);
  }

  getConfidenceColor(score: number): string {
    if (score >= 0.7) return '#27ae60';
    if (score >= 0.4) return '#f39c12';
    return '#e74c3c';
  }
}

