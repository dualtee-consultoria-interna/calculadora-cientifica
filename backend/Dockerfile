# Stage 1: Build
FROM node:20-alpine AS build
WORKDIR /app

# Copy only files needed for install + compile
COPY backend/package*.json backend/tsconfig.json ./backend/
COPY shared/ ./shared/
COPY backend/src/ ./backend/src/

WORKDIR /app/backend
RUN npm ci
RUN npm run build

# Stage 2: Runtime
FROM node:20-alpine
WORKDIR /app

COPY --from=build /app/backend/package*.json ./
RUN npm ci --omit=dev

COPY --from=build /app/backend/dist ./dist

EXPOSE 5000

HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD wget -qO- http://localhost:5000/health || exit 1

CMD ["node", "dist/backend/src/index.js"]
