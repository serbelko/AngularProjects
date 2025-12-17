from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base
from app.routers import auth, workouts, logs, recommendations

# Создаем таблицы в БД
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="SportProject API",
    description="API для системы управления спортивными тренировками",
    version="1.0.0"
)

# Настройка CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200"],  # Angular dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Подключаем роутеры
app.include_router(auth.router)
app.include_router(workouts.router)
app.include_router(logs.router)
app.include_router(recommendations.router)

@app.get("/")
def read_root():
    return {
        "message": "Welcome to SportProject API",
        "docs": "/docs",
        "version": "1.0.0"
    }

@app.get("/health")
def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

