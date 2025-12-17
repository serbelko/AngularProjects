export enum WorkoutType {
  STRENGTH = 'strength',
  CARDIO = 'cardio',
  FLEXIBILITY = 'flexibility',
  MIXED = 'mixed'
}

export enum Difficulty {
  BEGINNER = 'beginner',
  INTERMEDIATE = 'intermediate',
  ADVANCED = 'advanced'
}

export interface Exercise {
  id: number;
  name: string;
  description?: string;
  muscle_groups?: string;
  equipment?: string;
  image_url?: string;
}

export interface Workout {
  id: number;
  name: string;
  description?: string;
  workout_type: WorkoutType;
  difficulty: Difficulty;
  duration_minutes?: number;
  image_url?: string;
  exercises: Exercise[];
}

export interface ExerciseLog {
  id?: number;
  exercise_id: number;
  sets: number;
  reps?: number;
  weight_kg?: number;
  duration_seconds?: number;
  distance_km?: number;
  notes?: string;
}

export interface WorkoutLog {
  id: number;
  user_id: number;
  workout_id?: number;
  date: string;
  duration_minutes?: number;
  notes?: string;
  exercise_logs: ExerciseLog[];
}

export interface WorkoutLogCreate {
  workout_id?: number;
  date?: string;
  duration_minutes?: number;
  notes?: string;
  exercise_logs: ExerciseLog[];
}

