import { Workout } from './workout.model';

export interface Recommendation {
  id: number;
  workout_id: number;
  reason: string;
  confidence_score: number;
  priority: number;
  workout?: Workout;
}

export interface RecommendationResponse {
  recommendations: Recommendation[];
  analysis: {
    total_workouts: number;
    avg_frequency: number;
    workout_types: Record<string, number>;
    most_used_exercises: number[];
    progress_trend: string;
    avg_duration: number;
    recommendation_reason: string;
  };
}

