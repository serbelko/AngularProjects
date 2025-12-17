from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime
from app.database import get_db
from app.models.workout_log import WorkoutLog, ExerciseLog
from app.models.user import User
from app.schemas.workout import WorkoutLog as WorkoutLogSchema, WorkoutLogCreate
from app.routers.auth import get_current_user

router = APIRouter(prefix="/logs", tags=["logs"])

@router.post("/", response_model=WorkoutLogSchema)
def create_workout_log(
    log: WorkoutLogCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    db_log = WorkoutLog(
        user_id=current_user.id,
        workout_id=log.workout_id,
        date=log.date or datetime.utcnow(),
        duration_minutes=log.duration_minutes,
        notes=log.notes
    )
    
    db.add(db_log)
    db.flush()
    
    # Добавляем логи упражнений
    for ex_log_data in log.exercise_logs:
        ex_log = ExerciseLog(
            workout_log_id=db_log.id,
            exercise_id=ex_log_data.exercise_id,
            sets=ex_log_data.sets,
            reps=ex_log_data.reps,
            weight_kg=ex_log_data.weight_kg,
            duration_seconds=ex_log_data.duration_seconds,
            distance_km=ex_log_data.distance_km,
            notes=ex_log_data.notes
        )
        db.add(ex_log)
    
    db.commit()
    db.refresh(db_log)
    return db_log

@router.get("/", response_model=List[WorkoutLogSchema])
def get_workout_logs(
    skip: int = 0,
    limit: int = 100,
    start_date: Optional[datetime] = None,
    end_date: Optional[datetime] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    query = db.query(WorkoutLog).filter(WorkoutLog.user_id == current_user.id)
    
    if start_date:
        query = query.filter(WorkoutLog.date >= start_date)
    if end_date:
        query = query.filter(WorkoutLog.date <= end_date)
    
    logs = query.order_by(WorkoutLog.date.desc()).offset(skip).limit(limit).all()
    return logs

@router.get("/{log_id}", response_model=WorkoutLogSchema)
def get_workout_log(
    log_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    log = db.query(WorkoutLog).filter(
        WorkoutLog.id == log_id,
        WorkoutLog.user_id == current_user.id
    ).first()
    
    if not log:
        raise HTTPException(status_code=404, detail="Workout log not found")
    return log

@router.delete("/{log_id}")
def delete_workout_log(
    log_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    log = db.query(WorkoutLog).filter(
        WorkoutLog.id == log_id,
        WorkoutLog.user_id == current_user.id
    ).first()
    
    if not log:
        raise HTTPException(status_code=404, detail="Workout log not found")
    
    db.delete(log)
    db.commit()
    return {"message": "Workout log deleted successfully"}

