from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models.workout import Workout, Exercise
from app.models.user import User
from app.schemas.workout import Workout as WorkoutSchema, WorkoutCreate, Exercise as ExerciseSchema
from app.routers.auth import get_current_user

router = APIRouter(prefix="/workouts", tags=["workouts"])

@router.get("/", response_model=List[WorkoutSchema])
def get_workouts(
    skip: int = 0,
    limit: int = 100,
    workout_type: Optional[str] = None,
    difficulty: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(Workout)
    
    if workout_type:
        query = query.filter(Workout.workout_type == workout_type)
    if difficulty:
        query = query.filter(Workout.difficulty == difficulty)
    
    workouts = query.offset(skip).limit(limit).all()
    return workouts

@router.get("/{workout_id}", response_model=WorkoutSchema)
def get_workout(workout_id: int, db: Session = Depends(get_db)):
    workout = db.query(Workout).filter(Workout.id == workout_id).first()
    if not workout:
        raise HTTPException(status_code=404, detail="Workout not found")
    return workout

@router.post("/", response_model=WorkoutSchema)
def create_workout(
    workout: WorkoutCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    db_workout = Workout(
        name=workout.name,
        description=workout.description,
        workout_type=workout.workout_type,
        difficulty=workout.difficulty,
        duration_minutes=workout.duration_minutes,
        image_url=workout.image_url
    )
    
    # Добавляем упражнения
    if workout.exercise_ids:
        exercises = db.query(Exercise).filter(Exercise.id.in_(workout.exercise_ids)).all()
        db_workout.exercises = exercises
    
    db.add(db_workout)
    db.commit()
    db.refresh(db_workout)
    return db_workout

@router.get("/exercises/", response_model=List[ExerciseSchema])
def get_exercises(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    exercises = db.query(Exercise).offset(skip).limit(limit).all()
    return exercises

@router.get("/exercises/{exercise_id}", response_model=ExerciseSchema)
def get_exercise(exercise_id: int, db: Session = Depends(get_db)):
    exercise = db.query(Exercise).filter(Exercise.id == exercise_id).first()
    if not exercise:
        raise HTTPException(status_code=404, detail="Exercise not found")
    return exercise

