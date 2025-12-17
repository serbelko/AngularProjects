from pydantic import BaseModel
from typing import List, Optional
from app.schemas.workout import Workout

class RecommendationBase(BaseModel):
    workout_id: int
    reason: str
    confidence_score: float  # 0.0 - 1.0
    priority: int  # 1-5, где 5 - наивысший приоритет

class Recommendation(RecommendationBase):
    id: int
    workout: Optional[Workout] = None
    
    class Config:
        from_attributes = True

class RecommendationResponse(BaseModel):
    recommendations: List[Recommendation]
    analysis: dict  # Дополнительная аналитика

