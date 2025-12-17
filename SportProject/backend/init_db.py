"""
Скрипт для инициализации базы данных с тестовыми данными
"""
from app.database import engine, Base, SessionLocal
from app.models import User, Workout, Exercise
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def init_db():
    # Создаем все таблицы
    Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    
    try:
        # Создаем тестового пользователя
        test_user = db.query(User).filter(User.username == "testuser").first()
        if not test_user:
            test_user = User(
                email="test@example.com",
                username="testuser",
                hashed_password=pwd_context.hash("testpass123"),
                full_name="Test User"
            )
            db.add(test_user)
            db.commit()
            print("✓ Тестовый пользователь создан (username: testuser, password: testpass123)")
        
        # Создаем упражнения
        exercises_data = [
            {"name": "Приседания", "description": "Базовое упражнение для ног", "muscle_groups": "ноги, ягодицы"},
            {"name": "Жим лежа", "description": "Упражнение для груди", "muscle_groups": "грудь, трицепс"},
            {"name": "Становая тяга", "description": "Комплексное упражнение", "muscle_groups": "спина, ноги"},
            {"name": "Подтягивания", "description": "Упражнение для спины", "muscle_groups": "спина, бицепс"},
            {"name": "Бег", "description": "Кардио упражнение", "muscle_groups": "ноги, кардио"},
            {"name": "Планка", "description": "Упражнение на кор", "muscle_groups": "пресс, кор"},
        ]
        
        exercises = []
        for ex_data in exercises_data:
            exercise = db.query(Exercise).filter(Exercise.name == ex_data["name"]).first()
            if not exercise:
                exercise = Exercise(**ex_data)
                db.add(exercise)
                exercises.append(exercise)
            else:
                exercises.append(exercise)
        
        db.commit()
        print(f"✓ Создано {len(exercises)} упражнений")
        
        # Создаем тренировки
        workouts_data = [
            {
                "name": "Силовая тренировка для начинающих",
                "description": "Базовая программа для развития силы",
                "workout_type": "strength",
                "difficulty": "beginner",
                "duration_minutes": 60,
                "exercise_ids": [exercises[0].id, exercises[1].id, exercises[3].id]
            },
            {
                "name": "Кардио тренировка",
                "description": "Интенсивная кардио сессия",
                "workout_type": "cardio",
                "difficulty": "intermediate",
                "duration_minutes": 45,
                "exercise_ids": [exercises[4].id, exercises[5].id]
            },
            {
                "name": "Полная тренировка тела",
                "description": "Комплексная тренировка всех групп мышц",
                "workout_type": "mixed",
                "difficulty": "advanced",
                "duration_minutes": 90,
                "exercise_ids": [ex.id for ex in exercises]
            },
        ]
        
        for w_data in workouts_data:
            workout = db.query(Workout).filter(Workout.name == w_data["name"]).first()
            if not workout:
                exercise_ids = w_data.pop("exercise_ids")
                workout = Workout(**w_data)
                db.add(workout)
                db.flush()
                
                # Добавляем упражнения к тренировке через связующую таблицу
                workout_exercises = db.query(Exercise).filter(Exercise.id.in_(exercise_ids)).all()
                workout.exercises.extend(workout_exercises)
                db.commit()
                db.refresh(workout)
                print(f"✓ Создана тренировка: {workout.name} с {len(workout_exercises)} упражнениями")
        
        print("\n✅ База данных успешно инициализирована!")
        print("\nТестовые данные:")
        print("  Пользователь: testuser / testpass123")
        print("  Упражнений: 6")
        print("  Тренировок: 3")
        
    except Exception as e:
        print(f"❌ Ошибка при инициализации: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    init_db()

