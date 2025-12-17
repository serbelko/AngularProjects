from sqlalchemy import Column, Integer, String, Text, Enum, ForeignKey, Table
from sqlalchemy.orm import relationship
from app.database import Base
import enum

class WorkoutType(str, enum.Enum):
    STRENGTH = "strength"
    CARDIO = "cardio"
    FLEXIBILITY = "flexibility"
    MIXED = "mixed"

class Difficulty(str, enum.Enum):
    BEGINNER = "beginner"
    INTERMEDIATE = "intermediate"
    ADVANCED = "advanced"

# Связующая таблица для тренировок и упражнений
workout_exercise = Table(
    "workout_exercise",
    Base.metadata,
    Column("workout_id", Integer, ForeignKey("workouts.id")),
    Column("exercise_id", Integer, ForeignKey("exercises.id"))
)

class Workout(Base):
    __tablename__ = "workouts"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False, index=True)
    description = Column(Text, nullable=True)
    workout_type = Column(Enum(WorkoutType), nullable=False)
    difficulty = Column(Enum(Difficulty), nullable=False)
    duration_minutes = Column(Integer, nullable=True)
    image_url = Column(String, nullable=True)
    
    # Связи
    exercises = relationship("Exercise", secondary=workout_exercise, back_populates="workouts")
    workout_logs = relationship("WorkoutLog", back_populates="workout")

class Exercise(Base):
    __tablename__ = "exercises"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False, index=True)
    description = Column(Text, nullable=True)
    muscle_groups = Column(String, nullable=True)  # JSON строка с группами мышц
    equipment = Column(String, nullable=True)
    image_url = Column(String, nullable=True)
    
    # Связи
    workouts = relationship("Workout", secondary=workout_exercise, back_populates="exercises")
    exercise_logs = relationship("ExerciseLog", back_populates="exercise")

