# CONFIGURAÇÃO DE AMBIENTE - WINDOWS + VSCODE + DOCKER

## CONTEXTO
O desenvolvedor está trabalhando no **Windows** usando **Visual Studio Code** como IDE principal. Todo o sistema deve ser configurado para funcionar perfeitamente neste ambiente, utilizando **Docker** para containerização e garantindo compatibilidade total.

## AMBIENTE DE DESENVOLVIMENTO

### Sistema Operacional
- **Windows 10/11** (64-bit)
- **WSL 2** (Windows Subsystem for Linux 2) - OBRIGATÓRIO para Docker
- **PowerShell 7+** ou **Git Bash** para comandos

### IDE e Ferramentas
- **Visual Studio Code** (versão mais recente)
- **Git for Windows** (versão mais recente)
- **Docker Desktop for Windows** (versão mais recente)
- **Node.js 20 LTS** (para frontend)
- **Composer 2** (para backend - via Docker ou local)

### Extensões VSCode OBRIGATÓRIAS

#### Para Frontend (Vue.js)
```json
{
  "recommendations": [
    "Vue.volar",
    "Vue.vscode-typescript-vue-plugin",
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "usernamehw.errorlens",
    "streetsidesoftware.code-spell-checker",
    "ms-vscode.vscode-typescript-next",
    "formulahendry.auto-rename-tag",
    "pranaygp.vscode-css-peek",
    "zignd.html-css-class-completion"
  ]
}
```

#### Para Backend (Laravel)
```json
{
  "recommendations": [
    "bmewburn.vscode-intelephense-client",
    "MehediDracula.php-namespace-resolver",
    "amiralizadeh9480.laravel-extra-intellisense",
    "onecentlin.laravel-blade",
    "onecentlin.laravel5-snippets",
    "ryannaddy.laravel-artisan",
    "codingyu.laravel-goto-view",
    "shufo.vscode-blade-formatter"
  ]
}
```

#### Para Docker e Geral
```json
{
  "recommendations": [
    "ms-azuretools.vscode-docker",
    "ms-vscode-remote.remote-containers",
    "ms-vscode-remote.remote-wsl",
    "EditorConfig.EditorConfig",
    "GitHub.copilot",
    "eamodio.gitlens",
    "yzhang.markdown-all-in-one"
  ]
}
```

## ESTRUTURA DO PROJETO COM DOCKER

```
video-locadora/
├── frontend/                    # Aplicação Vue.js
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── .env.local
│   ├── Dockerfile
│   └── .dockerignore
│
├── backend/                     # Aplicação Laravel
│   ├── app/
│   ├── config/
│   ├── database/
│   ├── routes/
│   ├── composer.json
│   ├── .env
│   ├── Dockerfile
│   └── .dockerignore
│
├── docker/                      # Configurações Docker
│   ├── nginx/
│   │   └── default.conf
│   ├── php/
│   │   ├── Dockerfile
│   │   └── php.ini
│   └── mysql/
│       └── my.cnf
│
├── docker-compose.yml           # Orquestração de containers
├── docker-compose.dev.yml       # Override para desenvolvimento
├── .env.example                 # Variáveis de ambiente exemplo
├── Makefile                     # Comandos facilitadores
└── README.md                    # Documentação do projeto
```

## DOCKER COMPOSE COMPLETO

### docker-compose.yml
```yaml
version: '3.8'

services:
  # Frontend Vue.js
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
      target: development
    container_name: videolocadora_frontend
    ports:
      - "5173:5173"
    volumes:
      - ./frontend:/app
      - /app/node_modules
    environment:
      - VITE_API_URL=http://localhost:8000/api/v1
      - NODE_ENV=development
    networks:
      - videolocadora-network
    command: npm run dev -- --host 0.0.0.0

  # Backend Laravel
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
      target: development
    container_name: videolocadora_backend
    ports:
      - "8000:8000"
    volumes:
      - ./backend:/var/www/html
      - /var/www/html/vendor
    environment:
      - APP_ENV=local
      - APP_DEBUG=true
      - DB_HOST=mysql
      - DB_DATABASE=videolocadora
      - DB_USERNAME=videolocadora_user
      - DB_PASSWORD=secret
      - REDIS_HOST=redis
      - QUEUE_CONNECTION=redis
    depends_on:
      mysql:
        condition: service_healthy
      redis:
        condition: service_healthy
    networks:
      - videolocadora-network
    command: php artisan serve --host=0.0.0.0 --port=8000

  # Nginx (opcional, para produção)
  nginx:
    image: nginx:alpine
    container_name: videolocadora_nginx
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./docker/nginx/default.conf:/etc/nginx/conf.d/default.conf
      - ./backend/public:/var/www/html/public
    depends_on:
      - backend
    networks:
      - videolocadora-network
    profiles:
      - production

  # MySQL Database
  mysql:
    image: mysql:8.0
    container_name: videolocadora_mysql
    ports:
      - "3306:3306"
    environment:
      - MYSQL_ROOT_PASSWORD=root
      - MYSQL_DATABASE=videolocadora
      - MYSQL_USER=videolocadora_user
      - MYSQL_PASSWORD=secret
    volumes:
      - mysql_data:/var/lib/mysql
      - ./docker/mysql/my.cnf:/etc/mysql/conf.d/my.cnf
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost"]
      interval: 10s
      timeout: 5s
      retries: 5
    networks:
      - videolocadora-network

  # Redis (Cache e Queues)
  redis:
    image: redis:7-alpine
    container_name: videolocadora_redis
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 5s
      retries: 5
    networks:
      - videolocadora-network

  # PhpMyAdmin (Gerenciamento de DB)
  phpmyadmin:
    image: phpmyadmin:latest
    container_name: videolocadora_phpmyadmin
    ports:
      - "8080:80"
    environment:
      - PMA_HOST=mysql
      - PMA_USER=root
      - PMA_PASSWORD=root
    depends_on:
      - mysql
    networks:
      - videolocadora-network

  # Laravel Horizon (Monitor de Filas)
  horizon:
    build:
      context: ./backend
      dockerfile: Dockerfile
      target: development
    container_name: videolocadora_horizon
    volumes:
      - ./backend:/var/www/html
    environment:
      - APP_ENV=local
      - DB_HOST=mysql
      - REDIS_HOST=redis
    depends_on:
      - backend
      - redis
    networks:
      - videolocadora-network
    command: php artisan horizon
    profiles:
      - production

  # Mailhog (Teste de E-mails em desenvolvimento)
  mailhog:
    image: mailhog/mailhog:latest
    container_name: videolocadora_mailhog
    ports:
      - "1025:1025"  # SMTP
      - "8025:8025"  # Web UI
    networks:
      - videolocadora-network

networks:
  videolocadora-network:
    driver: bridge

volumes:
  mysql_data:
    driver: local
  redis_data:
    driver: local
```

## DOCKERFILE - FRONTEND (Vue.js)

### frontend/Dockerfile
```dockerfile
# Stage 1: Development
FROM node:20-alpine AS development

WORKDIR /app

# Copiar package files
COPY package*.json ./

# Instalar dependências
RUN npm ci

# Copiar código fonte
COPY . .

# Expor porta Vite
EXPOSE 5173

# Comando de desenvolvimento
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]

# Stage 2: Build
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Stage 3: Production
FROM nginx:alpine AS production

# Copiar build para nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Copiar configuração nginx customizada
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### frontend/nginx.conf (para produção)
```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml text/javascript;
    gzip_min_length 1000;

    # Cache static assets
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

## DOCKERFILE - BACKEND (Laravel)

### backend/Dockerfile
```dockerfile
# Stage 1: Development
FROM php:8.3-fpm AS development

# Instalar dependências do sistema
RUN apt-get update && apt-get install -y \
    git \
    curl \
    libpng-dev \
    libonig-dev \
    libxml2-dev \
    libzip-dev \
    zip \
    unzip \
    && docker-php-ext-install pdo_mysql mbstring exif pcntl bcmath gd zip

# Instalar Redis extension
RUN pecl install redis && docker-php-ext-enable redis

# Instalar Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Configurar diretório de trabalho
WORKDIR /var/www/html

# Copiar arquivos do projeto
COPY . .

# Instalar dependências do Composer
RUN composer install --no-interaction --prefer-dist --optimize-autoloader

# Permissões
RUN chown -R www-data:www-data /var/www/html/storage /var/www/html/bootstrap/cache

EXPOSE 8000

CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=8000"]

# Stage 2: Production
FROM php:8.3-fpm AS production

RUN apt-get update && apt-get install -y \
    libpng-dev \
    libonig-dev \
    libxml2-dev \
    libzip-dev \
    zip \
    && docker-php-ext-install pdo_mysql mbstring exif pcntl bcmath gd zip \
    && pecl install redis && docker-php-ext-enable redis

COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html

COPY . .

RUN composer install --no-dev --no-interaction --prefer-dist --optimize-autoloader \
    && php artisan config:cache \
    && php artisan route:cache \
    && php artisan view:cache

RUN chown -R www-data:www-data /var/www/html

EXPOSE 9000

CMD ["php-fpm"]
```

## MAKEFILE - COMANDOS FACILITADORES

### Makefile (raiz do projeto)
```makefile
.PHONY: help install up down restart logs shell-frontend shell-backend db-migrate db-seed test-frontend test-backend clean

help: ## Mostrar ajuda
	@echo "Comandos disponíveis:"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

install: ## Instalar e configurar o projeto completo
	@echo "🚀 Instalando projeto..."
	docker-compose up -d
	@echo "⏳ Aguardando serviços iniciarem..."
	sleep 10
	@echo "📦 Instalando dependências do backend..."
	docker-compose exec backend composer install
	docker-compose exec backend cp .env.example .env
	docker-compose exec backend php artisan key:generate
	@echo "🗄️ Configurando banco de dados..."
	docker-compose exec backend php artisan migrate:fresh --seed
	@echo "📦 Instalando dependências do frontend..."
	docker-compose exec frontend npm install
	@echo "✅ Projeto instalado com sucesso!"
	@echo "🌐 Frontend: http://localhost:5173"
	@echo "🔧 Backend: http://localhost:8000"
	@echo "💾 PhpMyAdmin: http://localhost:8080"
	@echo "📧 Mailhog: http://localhost:8025"

up: ## Iniciar todos os containers
	docker-compose up -d

down: ## Parar todos os containers
	docker-compose down

restart: ## Reiniciar todos os containers
	docker-compose restart

logs: ## Ver logs de todos os containers
	docker-compose logs -f

logs-frontend: ## Ver logs do frontend
	docker-compose logs -f frontend

logs-backend: ## Ver logs do backend
	docker-compose logs -f backend

shell-frontend: ## Acessar shell do container frontend
	docker-compose exec frontend sh

shell-backend: ## Acessar shell do container backend
	docker-compose exec backend bash

db-migrate: ## Rodar migrations
	docker-compose exec backend php artisan migrate

db-seed: ## Rodar seeders
	docker-compose exec backend php artisan db:seed

db-fresh: ## Recriar banco de dados com seeders
	docker-compose exec backend php artisan migrate:fresh --seed

test-frontend: ## Rodar testes do frontend
	docker-compose exec frontend npm run test

test-backend: ## Rodar testes do backend
	docker-compose exec backend php artisan test

clean: ## Limpar containers, volumes e cache
	docker-compose down -v
	docker system prune -f
	rm -rf backend/vendor backend/node_modules
	rm -rf frontend/node_modules

build: ## Rebuild containers
	docker-compose build --no-cache

artisan: ## Rodar comando artisan (usar: make artisan cmd="migrate")
	docker-compose exec backend php artisan $(cmd)

npm: ## Rodar comando npm no frontend (usar: make npm cmd="install axios")
	docker-compose exec frontend npm $(cmd)

composer: ## Rodar comando composer (usar: make composer cmd="require package")
	docker-compose exec backend composer $(cmd)
```

## CONFIGURAÇÃO VSCODE

### .vscode/settings.json
```json
{
  // Editor
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true,
    "source.organizeImports": true
  },
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.tabSize": 2,
  "editor.linkedEditing": true,

  // Frontend (Vue/TypeScript)
  "[vue]": {
    "editor.defaultFormatter": "Vue.volar"
  },
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[javascript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },

  // Backend (PHP/Laravel)
  "[php]": {
    "editor.defaultFormatter": "bmewburn.vscode-intelephense-client",
    "editor.tabSize": 4
  },
  "intelephense.files.exclude": [
    "**/vendor/**",
    "**/node_modules/**"
  ],

  // Tailwind
  "tailwindCSS.experimental.classRegex": [
    ["class:\\s*?[\"'`]([^\"'`]*).*?[\"'`]", "[\"'`]([^\"'`]*).*?[\"'`]"]
  ],

  // Files
  "files.associations": {
    "*.blade.php": "blade",
    "*.env*": "properties"
  },
  "files.exclude": {
    "**/node_modules": true,
    "**/vendor": true,
    "**/.git": true
  },

  // Docker
  "remote.containers.defaultExtensions": [
    "bmewburn.vscode-intelephense-client",
    "Vue.volar"
  ],

  // Terminal
  "terminal.integrated.defaultProfile.windows": "PowerShell",
  "terminal.integrated.profiles.windows": {
    "PowerShell": {
      "source": "PowerShell",
      "icon": "terminal-powershell"
    },
    "Git Bash": {
      "path": "C:\\Program Files\\Git\\bin\\bash.exe",
      "icon": "terminal-bash"
    }
  }
}
```

### .vscode/extensions.json
```json
{
  "recommendations": [
    "Vue.volar",
    "Vue.vscode-typescript-vue-plugin",
    "bmewburn.vscode-intelephense-client",
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "ms-azuretools.vscode-docker",
    "ms-vscode-remote.remote-containers",
    "onecentlin.laravel-blade",
    "amiralizadeh9480.laravel-extra-intellisense"
  ]
}
```

### .vscode/launch.json (Debug)
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Launch Chrome - Frontend",
      "type": "chrome",
      "request": "launch",
      "url": "http://localhost:5173",
      "webRoot": "${workspaceFolder}/frontend/src"
    },
    {
      "name": "Listen for Xdebug - Backend",
      "type": "php",
      "request": "launch",
      "port": 9003,
      "pathMappings": {
        "/var/www/html": "${workspaceFolder}/backend"
      }
    }
  ]
}
```

## COMANDOS PARA WINDOWS (PowerShell)

### Setup Inicial
```powershell
# Clonar repositório
git clone <repo-url> video-locadora
cd video-locadora

# Verificar se Docker está rodando
docker --version
docker-compose --version

# Instalar projeto completo
make install
# OU manualmente:
docker-compose up -d
docker-compose exec backend composer install
docker-compose exec backend cp .env.example .env
docker-compose exec backend php artisan key:generate
docker-compose exec backend php artisan migrate:fresh --seed
docker-compose exec frontend npm install
```

### Comandos Diários
```powershell
# Iniciar ambiente
make up
# OU
docker-compose up -d

# Ver logs
make logs
# OU
docker-compose logs -f

# Parar ambiente
make down
# OU
docker-compose down

# Acessar containers
make shell-backend
make shell-frontend
# OU
docker-compose exec backend bash
docker-compose exec frontend sh

# Rodar migrations
make db-migrate
# OU
docker-compose exec backend php artisan migrate

# Rodar testes
make test-backend
make test-frontend
# OU
docker-compose exec backend php artisan test
docker-compose exec frontend npm run test
```

## PORTAS UTILIZADAS

```
5173  - Frontend Vue.js (Vite Dev Server)
8000  - Backend Laravel (PHP Artisan Serve)
80    - Nginx (Produção)
3306  - MySQL
6379  - Redis
8080  - PhpMyAdmin
8025  - Mailhog Web UI
1025  - Mailhog SMTP
```

## VARIÁVEIS DE AMBIENTE

### frontend/.env.local
```env
VITE_API_URL=http://localhost:8000/api/v1
VITE_APP_NAME=Video Locadora
VITE_APP_ENV=development
```

### backend/.env
```env
APP_NAME="Video Locadora"
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=mysql
DB_PORT=3306
DB_DATABASE=videolocadora
DB_USERNAME=videolocadora_user
DB_PASSWORD=secret

CACHE_DRIVER=redis
SESSION_DRIVER=redis
QUEUE_CONNECTION=redis

REDIS_HOST=redis
REDIS_PASSWORD=null
REDIS_PORT=6379

MAIL_MAILER=smtp
MAIL_HOST=mailhog
MAIL_PORT=1025
MAIL_USERNAME=null
MAIL_PASSWORD=null
MAIL_ENCRYPTION=null
MAIL_FROM_ADDRESS="noreply@videolocadora.com"
MAIL_FROM_NAME="${APP_NAME}"

SANCTUM_STATEFUL_DOMAINS=localhost:5173
SESSION_DOMAIN=localhost
```

## TROUBLESHOOTING WINDOWS

### WSL 2 não configurado
```powershell
# Habilitar WSL
wsl --install

# Definir WSL 2 como padrão
wsl --set-default-version 2

# Reiniciar Docker Desktop
```

### Erro de Permissões
```powershell
# Executar PowerShell como Administrador
# Permitir execução de scripts
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Porta já em uso
```powershell
# Verificar processos usando porta
netstat -ano | findstr :8000
netstat -ano | findstr :5173

# Matar processo (substitua PID)
taskkill /PID <PID> /F
```

### Problemas com Line Endings (CRLF vs LF)
```powershell
# Configurar Git para usar LF
git config --global core.autocrlf input
git config --global core.eol lf

# Reconverter arquivos existentes
git add --renormalize .
```

### Docker Desktop não inicia
```powershell
# Reiniciar serviço WSL
wsl --shutdown
# Iniciar Docker Desktop novamente
```

## FLUXO DE TRABALHO RECOMENDADO

### 1. Início do Dia
```powershell
# Navegar para pasta do projeto
cd C:\Users\linha\OneDrive\Área de Trabalho\video-locadora

# Abrir no VSCode
code .

# Iniciar Docker containers
make up

# Ver logs se necessário
make logs
```

### 2. Desenvolvimento
- Frontend: Editar arquivos em `frontend/src/`, hot reload automático
- Backend: Editar arquivos em `backend/app/`, reiniciar container se necessário
- Banco: Acessar via PhpMyAdmin ou DBeaver/TablePlus

### 3. Testes
```powershell
# Rodar testes frequentemente
make test-frontend
make test-backend
```

### 4. Fim do Dia
```powershell
# Commit suas alterações
git add .
git commit -m "feat: descrição das mudanças"
git push

# Parar containers (opcional)
make down
```

## RECURSOS ADICIONAIS

### Atalhos VSCode Úteis
```
Ctrl + P          - Quick Open (buscar arquivos)
Ctrl + Shift + P  - Command Palette
Ctrl + `          - Toggle Terminal
Ctrl + B          - Toggle Sidebar
Alt + Shift + F   - Format Document
F5                - Start Debugging
Ctrl + Shift + F  - Search in Files
```

### Links Úteis Locais
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000/api/v1
- API Docs: http://localhost:8000/api/documentation
- PhpMyAdmin: http://localhost:8080
- Mailhog: http://localhost:8025

## INSTRUÇÕES FINAIS

- **SEMPRE use Docker** para consistência entre ambientes
- **WSL 2 é obrigatório** no Windows para Docker funcionar bem
- **Use o Makefile** para facilitar comandos comuns
- **PowerShell ou Git Bash** para executar comandos
- **Extensões VSCode** instaladas facilitam muito o desenvolvimento
- **Line endings LF** configurados no Git para evitar problemas
- **Hot reload** funciona tanto no frontend quanto no backend
- **Logs em tempo real** para debug: `make logs`

**Este ambiente está 100% preparado para Windows + VSCode + Docker!**
