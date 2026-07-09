# ws_seguridad - imagen basada en tu requerimientos.txt real
FROM python:3.12-slim

WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

# Dependencias del sistema necesarias para compilar psycopg2-binary en algunas plataformas
RUN apt-get update && apt-get install -y --no-install-recommends \
    gcc \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*

# Copiamos primero solo el requerimientos.txt para aprovechar la cache de Docker:
# si no cambian las dependencias, no se reinstalan en cada build.
COPY src/utils/requerimientos.txt ./requerimientos.txt
RUN pip install --no-cache-dir -r requerimientos.txt

# Ahora sí copiamos el resto del código del microservicio
COPY . .

# Carpeta de logs (HandleLogs escribe ahi); se crea por si el volumen no la trae
RUN mkdir -p src/utils/general/LOGS

EXPOSE 8101

CMD ["python", "app.py"]
