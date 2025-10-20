# 🎬 Video Locadora - Sistema Completo

Sistema completo de video locadora com frontend em Vue.js 3, backend em Laravel 11, e API REST com autenticação Bearer Token, containerizado com Docker.

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Arquitetura](#arquitetura)
- [Documentação](#documentação)
- [Quick Start](#quick-start)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Tecnologias](#tecnologias)
- [URLs de Acesso](#urls-de-acesso)
- [Comandos Úteis](#comandos-úteis)

## 🎯 Visão Geral

Sistema de gerenciamento de video locadora com as seguintes funcionalidades:

### Para Clientes
- ✅ Cadastro e autenticação
- 🎬 Catálogo de filmes com busca e filtros
- 🛒 Sistema de locação (carrinho)
- 📊 Histórico de locações
- ⭐ Avaliação de filmes

### Para Funcionários/Administradores
- 📈 Dashboard com métricas
- 🎥 CRUD completo de filmes
- 👥 Gerenciamento de clientes
- 📦 Controle de locações e devoluções
- 💰 Relatórios financeiros
- 🔐 Gerenciamento de usuários e permissões

## 🏗️ Arquitetura

```
┌─────────────────┐     HTTP/REST API      ┌──────────────────┐
│                 │   (Bearer Token Auth)   │                  │
│  Frontend Vue 3 │◄──────────────────────►│  Backend Laravel │
│   (Port 5173)   │                         │   (Port 8000)    │
│                 │                         │                  │
└─────────────────┘                         └────────┬─────────┘
                                                     │
                                                     │
                                    ┌────────────────┼────────────────┐
                                    │                │                │
                              ┌─────▼─────┐   ┌─────▼─────┐   ┌─────▼─────┐
                              │   MySQL   │   │   Redis   │   │  Mailhog  │
                              │ (Port     │   │ (Port     │   │ (Port     │
                              │  3306)    │   │  6379)    │   │  8025)    │
                              └───────────┘   └───────────┘   └───────────┘
```

## 📚 Documentação

Este projeto contém 4 arquivos de documentação detalhados. **Leia na ordem:**

### 1. 🔧 [environment.md](./environment.md) - **LEIA PRIMEIRO!**
Configuração completa do ambiente Windows + VSCode + Docker:
- Setup do Docker Desktop + WSL 2
- Estrutura Docker Compose completa
- Dockerfiles para frontend e backend
- Configurações VSCode
- Extensões necessárias
- Makefile com comandos facilitadores
- Troubleshooting para Windows

### 2. 🎨 [front.md](./front.md) - Prompt Frontend
Instruções completas para criar o frontend Vue.js 3:
- Stack: Vue 3, TypeScript, Vite, Pinia, Vue Router, Tailwind CSS
- Arquitetura e estrutura de pastas
- Componentes e features
- Autenticação Bearer Token
- Testes com Vitest
- Dockerfile multi-stage

### 3. ⚙️ [back.md](./back.md) - Prompt Backend
Instruções completas para criar o backend Laravel 11:
- Stack: Laravel 11, PHP 8.3, MySQL, Redis
- Arquitetura limpa (Repository, Service, Action patterns)
- API REST completa
- Autenticação Sanctum
- Jobs, Events, Policies
- Testes com PHPUnit/Pest
- Dockerfile multi-stage

### 4. 🌐 [api.md](./api.md) - Documentação API
Especificação completa da API REST:
- Todos os endpoints documentados
- Exemplos de request/response
- Autenticação Bearer Token
- Códigos de status HTTP
- CORS e Rate Limiting
- OpenAPI/Swagger

## 🚀 Quick Start

### Pré-requisitos

- Windows 10/11 (64-bit)
- WSL 2 instalado
- Docker Desktop para Windows
- Visual Studio Code
- Git for Windows

### Instalação

```powershell
# 1. Clonar o repositório
git clone https://github.com/linhareseduardo/video-locadora.git
cd video-locadora

# 2. Instalar e configurar tudo (use o Makefile)
make install

# Ou manualmente:
docker-compose up -d
docker-compose exec backend composer install
docker-compose exec backend cp .env.example .env
docker-compose exec backend php artisan key:generate
docker-compose exec backend php artisan migrate:fresh --seed
docker-compose exec frontend npm install
```

### Executar

```powershell
# Iniciar todos os containers
make up

# Ver logs
make logs

# Parar containers
make down
```

## 📁 Estrutura do Projeto

```
video-locadora/
├── frontend/                    # Aplicação Vue.js 3
│   ├── src/
│   │   ├── components/         # Componentes reutilizáveis
│   │   ├── pages/              # Páginas/Views
│   │   ├── stores/             # Pinia stores
│   │   ├── services/           # API services
│   │   ├── router/             # Vue Router
│   │   └── types/              # TypeScript types
│   ├── Dockerfile              # Multi-stage build
│   ├── package.json
│   └── vite.config.ts
│
├── backend/                     # Aplicação Laravel 11
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   ├── Requests/
│   │   │   └── Resources/
│   │   ├── Models/
│   │   ├── Services/
│   │   ├── Repositories/
│   │   └── Actions/
│   ├── database/
│   │   ├── migrations/
│   │   ├── seeders/
│   │   └── factories/
│   ├── Dockerfile              # Multi-stage build
│   └── composer.json
│
├── docker/                      # Configurações Docker
│   ├── nginx/
│   ├── php/
│   └── mysql/
│
├── docker-compose.yml           # Orquestração
├── Makefile                     # Comandos facilitadores
├── environment.md               # 🔧 Config ambiente (LEIA PRIMEIRO)
├── front.md                     # 🎨 Prompt frontend
├── back.md                      # ⚙️ Prompt backend
├── api.md                       # 🌐 Documentação API
└── README.md                    # 📖 Este arquivo
```

## 💻 Tecnologias

### Frontend
- **Vue.js 3** - Framework progressivo
- **TypeScript** - Tipagem estática
- **Vite** - Build tool ultra-rápido
- **Pinia** - State management
- **Vue Router 4** - Roteamento
- **Tailwind CSS 4** - Estilização utility-first
- **Axios** - Cliente HTTP
- **VeeValidate + Zod** - Validação de formulários
- **Vitest** - Testes unitários

### Backend
- **Laravel 11** - Framework PHP
- **PHP 8.3** - Linguagem
- **MySQL 8.0** - Banco de dados
- **Redis** - Cache e filas
- **Laravel Sanctum** - Autenticação API
- **Spatie Permission** - Roles e permissões
- **Laravel Horizon** - Monitor de filas
- **PHPUnit/Pest** - Testes

### DevOps
- **Docker** - Containerização
- **Docker Compose** - Orquestração
- **Nginx** - Servidor web (produção)
- **Mailhog** - Teste de emails

## 🌐 URLs de Acesso

Após executar `make up` ou `docker-compose up -d`:

| Serviço | URL | Descrição |
|---------|-----|-----------|
| **Frontend** | http://localhost:5173 | Aplicação Vue.js |
| **Backend API** | http://localhost:8000 | API Laravel |
| **API Docs** | http://localhost:8000/api/documentation | Swagger UI |
| **PhpMyAdmin** | http://localhost:8080 | Gerenciador de DB |
| **Mailhog** | http://localhost:8025 | Emails de teste |

### Credenciais Padrão

**Banco de Dados:**
- Host: `localhost:3306`
- Database: `videolocadora`
- Username: `videolocadora_user`
- Password: `secret`

**PhpMyAdmin:**
- Username: `root`
- Password: `root`

**Usuário Admin (após seeders):**
- Email: `admin@videolocadora.com`
- Password: `password`

## 🛠️ Comandos Úteis

### Makefile (Recomendado)

```powershell
make help           # Ver todos os comandos disponíveis
make install        # Instalar projeto completo
make up             # Iniciar containers
make down           # Parar containers
make restart        # Reiniciar containers
make logs           # Ver logs de todos os containers
make logs-frontend  # Ver logs do frontend
make logs-backend   # Ver logs do backend
make shell-frontend # Acessar shell do container frontend
make shell-backend  # Acessar shell do container backend
make db-migrate     # Rodar migrations
make db-seed        # Rodar seeders
make db-fresh       # Recriar banco com seeders
make test-frontend  # Rodar testes frontend
make test-backend   # Rodar testes backend
make clean          # Limpar containers e cache
```

### Docker Compose (Manual)

```powershell
# Iniciar
docker-compose up -d

# Parar
docker-compose down

# Ver logs
docker-compose logs -f

# Executar comandos
docker-compose exec backend php artisan migrate
docker-compose exec backend php artisan db:seed
docker-compose exec frontend npm install
docker-compose exec frontend npm run test

# Rebuild containers
docker-compose build --no-cache
docker-compose up -d --force-recreate
```

### Laravel Artisan

```powershell
# Via Makefile
make artisan cmd="migrate"
make artisan cmd="db:seed"
make artisan cmd="make:controller UserController"

# Direto no container
docker-compose exec backend php artisan migrate
docker-compose exec backend php artisan tinker
docker-compose exec backend php artisan queue:work
docker-compose exec backend php artisan test
```

### NPM (Frontend)

```powershell
# Via Makefile
make npm cmd="install"
make npm cmd="run dev"
make npm cmd="run build"

# Direto no container
docker-compose exec frontend npm install
docker-compose exec frontend npm run dev
docker-compose exec frontend npm run test
docker-compose exec frontend npm run build
```

### Composer (Backend)

```powershell
# Via Makefile
make composer cmd="install"
make composer cmd="require spatie/laravel-permission"

# Direto no container
docker-compose exec backend composer install
docker-compose exec backend composer update
docker-compose exec backend composer require package/name
```

## 🐛 Troubleshooting

### Porta já em uso

```powershell
# Verificar processo na porta
netstat -ano | findstr :8000
netstat -ano | findstr :5173

# Matar processo
taskkill /PID <PID> /F
```

### Permissões do Laravel

```powershell
docker-compose exec backend chmod -R 775 storage bootstrap/cache
docker-compose exec backend chown -R www-data:www-data storage bootstrap/cache
```

### Resetar banco de dados

```powershell
make db-fresh
# OU
docker-compose exec backend php artisan migrate:fresh --seed
```

### Limpar cache

```powershell
# Laravel
docker-compose exec backend php artisan cache:clear
docker-compose exec backend php artisan config:clear
docker-compose exec backend php artisan route:clear
docker-compose exec backend php artisan view:clear

# Docker
docker-compose down -v
docker system prune -f
```

### Hot reload não funciona (Windows)

Certifique-se que `usePolling: true` está no `vite.config.ts`:

```typescript
export default defineConfig({
  server: {
    watch: {
      usePolling: true // NECESSÁRIO para Windows/Docker
    }
  }
})
```

## 📖 Para Jules (IA)

**FLUXO DE TRABALHO:**

1. **Primeiro**: Leia `environment.md` para entender a estrutura Docker completa
2. **Segundo**: Leia `api.md` para entender os endpoints e contratos
3. **Terceiro**: Crie o backend usando `back.md` como guia
4. **Quarto**: Crie o frontend usando `front.md` como guia
5. **Teste**: Garanta que tudo funciona via Docker

**IMPORTANTE:**
- Todos os arquivos `.md` são prompts/documentação para você
- Siga as instruções exatamente como descritas
- Tome decisões técnicas automaticamente
- Crie código production-ready
- Use as versões mais recentes de todas as tecnologias
- Garanta compatibilidade com Windows + Docker + WSL 2

## 📝 Licença

Este projeto é privado e proprietário.

## 👨‍💻 Autor

Eduardo Linhares (@linhareseduardo)

---

**⭐ Importante:** Sempre leia `environment.md` primeiro para configurar o ambiente corretamente!
