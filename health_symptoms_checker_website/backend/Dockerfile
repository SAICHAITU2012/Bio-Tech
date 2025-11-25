FROM python:3.11-slim
WORKDIR /app

# system deps for uvicorn and sqlite
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    wget \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# Optional: install SWI-Prolog so the container can run Prolog rules server-side
RUN apt-get update && apt-get install -y --no-install-recommends swi-prolog && rm -rf /var/lib/apt/lists/* || true

COPY backend/requirements.txt ./requirements.txt
RUN python -m pip install --upgrade pip setuptools wheel
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend app
COPY backend/app ./app
COPY backend/main.py ./main.py

# Copy ai_engine so backend can access it
COPY ai_engine ./ai_engine

EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
