# ws_academico - imagen basada en tu requerimientos.txt real
FROM python:3.12-slim

WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

RUN apt-get update && apt-get install -y --no-install-recommends \
    gcc \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*

COPY src/utils/requerimientos.txt ./requerimientos.txt
RUN pip install --no-cache-dir -r requerimientos.txt

COPY . .

RUN mkdir -p src/utils/general/LOGS

EXPOSE 8102

CMD ["python", "app.py"]
