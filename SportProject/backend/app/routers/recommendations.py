from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.user import User
from app.schemas.recommendation import RecommendationResponse
from app.routers.auth import get_current_user
from app.services.recommendation_service import RecommendationService

router = APIRouter(prefix="/recommendations", tags=["recommendations"])

@router.get("/", response_model=RecommendationResponse)
def get_recommendations(
    limit: int = 5,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Получить персонализированные рекомендации тренировок для текущего пользователя
    """
    return RecommendationService.get_recommendations(current_user.id, db, limit)

