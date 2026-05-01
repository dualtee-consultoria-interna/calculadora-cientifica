# Deployment Guide

This document covers deploying the scientific calculator to a Linux server using Docker Compose and nginx as a reverse proxy with SSL.

---

## Prerequisites

| Tool | Version | Purpose |
|------|---------|---------|
| Docker | 24+ | Container runtime |
| Docker Compose | v2+ | Multi-service orchestration |
| nginx | 1.18+ | Reverse proxy + SSL termination |
| certbot | latest | Let's Encrypt SSL certificates |

Install on Ubuntu/Debian:

```bash
# Docker
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER

# nginx + certbot
sudo apt install -y nginx certbot python3-certbot-nginx
```

---

## Step-by-step Deployment

### 1. Clone and configure

```bash
git clone <repo-url>
cd calculadora-cientifica

# Copy and fill environment files
cp .env.example .env
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# Edit values — at minimum set NODE_ENV=production and SENTRY_DSN if applicable
nano .env
```

> **Note on `VITE_API_URL`:** Vite embeds this at build time. Set it to the
> public-facing URL of your backend (e.g. `https://api.example.com`) before
> running `docker-compose up --build`.

### 2. Build and start containers

```bash
docker-compose up --build -d
```

This starts:
- **backend** on port `5000` (Express API)
- **frontend** on port `3000` (nginx serving the React SPA)

### 3. Verify containers are healthy

```bash
docker-compose ps
docker-compose logs -f
```

The backend healthcheck (`GET /health`) must return `{"status":"ok"}` before the
frontend container accepts traffic.

---

## nginx Reverse Proxy Configuration

Configure nginx on the host to terminate HTTPS and proxy traffic to the containers.

Create `/etc/nginx/sites-available/calculadora`:

```nginx
server {
    listen 80;
    server_name example.com www.example.com;

    # Frontend — React SPA
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Backend — REST API
    location /api/ {
        proxy_pass http://localhost:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable and reload nginx:

```bash
sudo ln -s /etc/nginx/sites-available/calculadora /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

## SSL/TLS with Let's Encrypt

```bash
# Obtain certificate and auto-configure nginx
sudo certbot --nginx -d example.com -d www.example.com

# Certbot adds HTTPS server block and redirects automatically.
# Verify auto-renewal works:
sudo certbot renew --dry-run
```

---

## Monitoring and Logs

```bash
# Tail all service logs
docker-compose logs -f

# Check container status and health
docker-compose ps

# Backend logs only
docker-compose logs -f backend

# nginx access logs
sudo tail -f /var/log/nginx/access.log
```

---

## Updating the Application

```bash
git pull origin main

# Rebuild and restart with zero downtime (compose replaces containers one at a time)
docker-compose up --build -d

# Verify the new containers are healthy
docker-compose ps
```
