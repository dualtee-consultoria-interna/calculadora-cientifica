# Stage 1: Build
FROM node:20-alpine AS build
WORKDIR /app

# Copy only files needed for install + compile
COPY frontend/package*.json frontend/vite.config.ts frontend/index.html ./frontend/
COPY frontend/tsconfig*.json ./frontend/
COPY frontend/src/ ./frontend/src/
COPY frontend/public/ ./frontend/public/
COPY shared/ ./shared/

WORKDIR /app/frontend
RUN npm ci
RUN npm run build

# Stage 2: Runtime (nginx serves static assets)
FROM nginx:alpine
COPY frontend/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/frontend/dist /usr/share/nginx/html

EXPOSE 3000
