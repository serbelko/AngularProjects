from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base

class WorkoutLog(Base):
    __tablename__ = "workout_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    workout_id = Column(Integer, ForeignKey("workouts.id"), nullable=True)
    date = Column(DateTime, default=datetime.utcnow, nullable=False)
    duration_minutes = Column(Integer, nullable=True)
    notes = Column(Text, nullable=True)
    
    # Связи
    user = relationship("User", back_populates="workout_logs")
    workout = relationship("Workout", back_populates="workout_logs")
    exercise_logs = relationship("ExerciseLog", back_populates="workout_log", cascade="all, delete-orphan")

class ExerciseLog(Base):
    __tablename__ = "exercise_logs"

    id = Column(Integer, primary_key=True, index=True)
    workout_log_id = Column(Integer, ForeignKey("workout_logs.id"), nullable=False)
    exercise_id = Column(Integer, ForeignKey("exercises.id"), nullable=False)
    sets = Column(Integer, nullable=False)
    reps = Column(Integer, nullable=True)
    weight_kg = Column(Float, nullable=True)
    duration_seconds = Column(Integer, nullable=True)  # Для кардио упражнений
    distance_km = Column(Float, nullable=True)  # Для бега/велосипеда
    notes = Column(Text, nullable=True)
    
    # Связи
    workout_log = relationship("WorkoutLog", back_populates="exercise_logs")
    exercise = relationship("Exercise", back_populates="exercise_logs")

