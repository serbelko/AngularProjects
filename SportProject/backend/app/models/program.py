from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base

class Program(Base):
    __tablename__ = "programs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    name = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    goal = Column(String, nullable=True)  # "muscle_gain", "weight_loss", "endurance"
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Связи
    user = relationship("User", back_populates="programs")
    program_workouts = relationship("ProgramWorkout", back_populates="program", cascade="all, delete-orphan")

class ProgramWorkout(Base):
    __tablename__ = "program_workouts"

    id = Column(Integer, primary_key=True, index=True)
    program_id = Column(Integer, ForeignKey("programs.id"), nullable=False)
    workout_id = Column(Integer, ForeignKey("workouts.id"), nullable=False)
    day_of_week = Column(Integer, nullable=False)  # 0-6 (понедельник-воскресенье)
    order = Column(Integer, nullable=False)  # Порядок в программе
    
    # Связи
    program = relationship("Program", back_populates="program_workouts")
    workout = relationship("Workout")

