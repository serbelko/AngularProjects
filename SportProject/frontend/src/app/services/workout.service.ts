import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Workout, WorkoutLog, WorkoutLogCreate, Exercise } from '../models/workout.model';
import { RecommendationResponse } from '../models/recommendation.model';

@Injectable({
  providedIn: 'root'
})
export class WorkoutService {
  constructor(private api: ApiService) {}

  getWorkouts(params?: {
    skip?: number;
    limit?: number;
    workout_type?: string;
    difficulty?: string;
  }): Observable<Workout[]> {
    return this.api.get<Workout[]>('/workouts/', params);
  }

  getWorkout(id: number): Observable<Workout> {
    return this.api.get<Workout>(`/workouts/${id}`);
  }

  getExercises(): Observable<Exercise[]> {
    return this.api.get<Exercise[]>('/workouts/exercises/');
  }

  getWorkoutLogs(params?: {
    skip?: number;
    limit?: number;
    start_date?: string;
    end_date?: string;
  }): Observable<WorkoutLog[]> {
    return this.api.get<WorkoutLog[]>('/logs/', params);
  }

  getWorkoutLog(id: number): Observable<WorkoutLog> {
    return this.api.get<WorkoutLog>(`/logs/${id}`);
  }

  createWorkoutLog(log: WorkoutLogCreate): Observable<WorkoutLog> {
    return this.api.post<WorkoutLog>('/logs/', log);
  }

  deleteWorkoutLog(id: number): Observable<void> {
    return this.api.delete<void>(`/logs/${id}`);
  }

  getRecommendations(limit: number = 5): Observable<RecommendationResponse> {
    return this.api.get<RecommendationResponse>(`/recommendations/?limit=${limit}`);
  }
}

