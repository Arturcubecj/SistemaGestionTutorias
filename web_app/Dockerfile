# web_app - build multi-stage para Next.js (tu package.json real vive en src/)

# ---------- Etapa 1: build ----------
FROM node:20-alpine AS builder
WORKDIR /app

# Copiamos primero solo los manifiestos para aprovechar la cache de Docker
COPY src/package.json src/package-lock.json ./
RUN npm ci

# Copiamos el resto del código fuente del frontend
COPY src/ .

# Next.js no falla si no existe /public, pero por si acaso la garantizamos
RUN mkdir -p public

# Variables NEXT_PUBLIC_* deben existir en tiempo de BUILD, no solo en runtime,
# porque Next.js las incrusta (embebe) en el bundle del navegador al compilar.
ARG NEXT_PUBLIC_WS_SEGURIDAD
ARG NEXT_PUBLIC_WS_ACADEMICO
ARG NEXT_PUBLIC_WS_TUTORIAS
ARG NEXT_PUBLIC_WS_CHATBOT
ENV NEXT_PUBLIC_WS_SEGURIDAD=$NEXT_PUBLIC_WS_SEGURIDAD \
    NEXT_PUBLIC_WS_ACADEMICO=$NEXT_PUBLIC_WS_ACADEMICO \
    NEXT_PUBLIC_WS_TUTORIAS=$NEXT_PUBLIC_WS_TUTORIAS \
    NEXT_PUBLIC_WS_CHATBOT=$NEXT_PUBLIC_WS_CHATBOT

RUN npm run build

# ---------- Etapa 2: runtime (imagen final, mucho mas liviana) ----------
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 8080

# "npm start" (next start) no lee la variable PORT automáticamente si el
# script en package.json no la referencia; por eso invocamos el binario de
# Next directamente indicando el puerto explícito.
ENV PORT=8080
CMD ["sh", "-c", "node_modules/.bin/next start -p ${PORT}"]
