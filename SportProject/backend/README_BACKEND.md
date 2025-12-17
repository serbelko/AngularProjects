# Backend - SportProject API

## Быстрый старт

1. Создайте виртуальное окружение:
```bash
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
```

2. Установите зависимости:
```bash
pip install -r requirements.txt
```

3. Создайте файл `.env`:
```bash
cp .env.example .env
```

4. Инициализируйте базу данных:
```bash
python init_db.py
```

5. Запустите сервер:
```bash
uvicorn app.main:app --reload --port 8000
```

API будет доступен по адресу: `http://localhost:8000`
Документация: `http://localhost:8000/docs`

## Тестовые данные

После инициализации БД доступны:
- Пользователь: `testuser` / `testpass123`
- 6 упражнений
- 3 тренировки

