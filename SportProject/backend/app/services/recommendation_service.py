from sqlalchemy.orm import Session
from typing import List, Dict
from app.models import WorkoutLog, ExerciseLog, Workout, User
from app.schemas.recommendation import Recommendation, RecommendationResponse
from datetime import datetime, timedelta
from collections import defaultdict

class RecommendationService:
    """
    Сервис для генерации AI-рекомендаций тренировок на основе истории пользователя
    """
    
    @staticmethod
    def get_recommendations(user_id: int, db: Session, limit: int = 5) -> RecommendationResponse:
        """
        Генерирует персонализированные рекомендации тренировок для пользователя
        """
        # Получаем историю тренировок за последние 30 дней
        thirty_days_ago = datetime.utcnow() - timedelta(days=30)
        recent_logs = db.query(WorkoutLog).filter(
            WorkoutLog.user_id == user_id,
            WorkoutLog.date >= thirty_days_ago
        ).all()
        
        # Анализируем данные
        analysis = RecommendationService._analyze_workout_history(recent_logs, db)
        
        # Получаем все доступные тренировки
        all_workouts = db.query(Workout).all()
        
        # Генерируем рекомендации
        recommendations = RecommendationService._generate_recommendations(
            all_workouts, analysis, recent_logs, limit
        )
        
        return RecommendationResponse(
            recommendations=recommendations,
            analysis=analysis
        )
    
    @staticmethod
    def _analyze_workout_history(logs: List[WorkoutLog], db: Session) -> Dict:
        """
        Анализирует историю тренировок и возвращает статистику
        """
        if not logs:
            return {
                "total_workouts": 0,
                "avg_frequency": 0,
                "workout_types": {},
                "most_used_exercises": [],
                "progress_trend": "neutral",
                "recommendation_reason": "Нет истории тренировок. Рекомендуем начать с базовых программ."
            }
        
        # Подсчет типов тренировок
        workout_types = defaultdict(int)
        exercise_usage = defaultdict(int)
        total_duration = 0
        
        for log in logs:
            if log.workout:
                workout_types[log.workout.workout_type.value] += 1
            
            for ex_log in log.exercise_logs:
                exercise_usage[ex_log.exercise_id] += 1
            
            if log.duration_minutes:
                total_duration += log.duration_minutes
        
        # Определяем частоту тренировок
        days_span = (logs[-1].date - logs[0].date).days + 1 if len(logs) > 1 else 1
        avg_frequency = len(logs) / max(days_span, 1) * 7  # тренировок в неделю
        
        # Находим самые используемые упражнения
        most_used = sorted(exercise_usage.items(), key=lambda x: x[1], reverse=True)[:5]
        most_used_exercises = [ex_id for ex_id, _ in most_used]
        
        # Определяем тренд прогресса (упрощенная версия)
        recent_logs = logs[-7:] if len(logs) >= 7 else logs
        older_logs = logs[:-7] if len(logs) >= 14 else []
        
        progress_trend = "improving" if len(recent_logs) > len(older_logs) else "neutral"
        
        return {
            "total_workouts": len(logs),
            "avg_frequency": round(avg_frequency, 2),
            "workout_types": dict(workout_types),
            "most_used_exercises": most_used_exercises,
            "progress_trend": progress_trend,
            "avg_duration": round(total_duration / len(logs), 2) if logs else 0,
            "recommendation_reason": RecommendationService._generate_reason(
                avg_frequency, workout_types, progress_trend
            )
        }
    
    @staticmethod
    def _generate_reason(frequency: float, types: Dict, trend: str) -> str:
        """
        Генерирует текстовое объяснение рекомендаций
        """
        reasons = []
        
        if frequency < 2:
            reasons.append("Низкая частота тренировок. Рекомендуем увеличить до 3-4 раз в неделю.")
        elif frequency > 6:
            reasons.append("Высокая частота тренировок. Убедитесь в достаточном восстановлении.")
        
        if not types.get("strength") and frequency > 0:
            reasons.append("Добавьте силовые тренировки для лучшего прогресса.")
        
        if trend == "improving":
            reasons.append("Отличный прогресс! Продолжайте в том же духе.")
        
        return " ".join(reasons) if reasons else "Продолжайте регулярные тренировки!"
    
    @staticmethod
    def _generate_recommendations(
        workouts: List[Workout],
        analysis: Dict,
        recent_logs: List[WorkoutLog],
        limit: int
    ) -> List[Recommendation]:
        """
        Генерирует список рекомендаций на основе анализа
        """
        recommendations = []
        used_workout_ids = {log.workout_id for log in recent_logs if log.workout_id}
        
        for workout in workouts:
            # Пропускаем уже использованные тренировки (или снижаем приоритет)
            if workout.id in used_workout_ids:
                continue
            
            # Вычисляем score для каждой тренировки
            score = RecommendationService._calculate_workout_score(workout, analysis)
            
            if score > 0.3:  # Минимальный порог для рекомендации
                recommendations.append(Recommendation(
                    workout_id=workout.id,
                    reason=RecommendationService._get_workout_reason(workout, analysis),
                    confidence_score=min(score, 1.0),
                    priority=int(score * 5) + 1
                ))
        
        # Сортируем по приоритету и score
        recommendations.sort(key=lambda x: (x.priority, x.confidence_score), reverse=True)
        
        return recommendations[:limit]
    
    @staticmethod
    def _calculate_workout_score(workout: Workout, analysis: Dict) -> float:
        """
        Вычисляет score (0-1) для тренировки на основе анализа
        """
        score = 0.5  # Базовый score
        
        # Увеличиваем score если тип тренировки редко используется
        workout_types = analysis.get("workout_types", {})
        current_type_count = workout_types.get(workout.workout_type.value, 0)
        total_workouts = analysis.get("total_workouts", 1)
        
        if current_type_count / max(total_workouts, 1) < 0.3:
            score += 0.3  # Поощряем разнообразие
        
        # Учитываем сложность относительно частоты тренировок
        frequency = analysis.get("avg_frequency", 0)
        if workout.difficulty.value == "beginner" and frequency < 2:
            score += 0.2
        elif workout.difficulty.value == "intermediate" and 2 <= frequency < 4:
            score += 0.2
        elif workout.difficulty.value == "advanced" and frequency >= 4:
            score += 0.2
        
        return min(score, 1.0)
    
    @staticmethod
    def _get_workout_reason(workout: Workout, analysis: Dict) -> str:
        """
        Генерирует текстовую причину рекомендации
        """
        reasons = []
        
        workout_types = analysis.get("workout_types", {})
        current_type_count = workout_types.get(workout.workout_type.value, 0)
        
        if current_type_count == 0:
            reasons.append(f"Вы еще не пробовали {workout.workout_type.value} тренировки.")
        
        if workout.difficulty.value == "beginner":
            reasons.append("Отлично подходит для начинающих.")
        elif workout.difficulty.value == "advanced":
            reasons.append("Для продвинутых спортсменов.")
        
        return " ".join(reasons) if reasons else "Рекомендуем попробовать эту тренировку."

