from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
from enum import Enum

class WorkoutType(str, Enum):
    STRENGTH = "strength"
    CARDIO = "cardio"
    FLEXIBILITY = "flexibility"
    MIXED = "mixed"

class Difficulty(str, Enum):
    BEGINNER = "beginner"
    INTERMEDIATE = "intermediate"
    ADVANCED = "advanced"

class ExerciseBase(BaseModel):
    name: str
    description: Optional[str] = None
    muscle_groups: Optional[str] = None
    equipment: Optional[str] = None
    image_url: Optional[str] = None

class Exercise(ExerciseBase):
    id: int
    
    class Config:
        from_attributes = True

class WorkoutBase(BaseModel):
    name: str
    description: Optional[str] = None
    workout_type: WorkoutType
    difficulty: Difficulty
    duration_minutes: Optional[int] = None
    image_url: Optional[str] = None

class WorkoutCreate(WorkoutBase):
    exercise_ids: List[int] = []

class Workout(WorkoutBase):
    id: int
    exercises: List[Exercise] = []
    
    class Config:
        from_attributes = True

class ExerciseLogBase(BaseModel):
    exercise_id: int
    sets: int
    reps: Optional[int] = None
    weight_kg: Optional[float] = None
    duration_seconds: Optional[int] = None
    distance_km: Optional[float] = None
    notes: Optional[str] = None

class ExerciseLogCreate(ExerciseLogBase):
    pass

class ExerciseLog(ExerciseLogBase):
    id: int
    
    class Config:
        from_attributes = True

class WorkoutLogBase(BaseModel):
    workout_id: Optional[int] = None
    date: Optional[datetime] = None
    duration_minutes: Optional[int] = None
    notes: Optional[str] = None

class WorkoutLogCreate(WorkoutLogBase):
    exercise_logs: List[ExerciseLogCreate] = []

class WorkoutLog(WorkoutLogBase):
    id: int
    user_id: int
    exercise_logs: List[ExerciseLog] = []
    
    class Config:
        from_attributes = True

