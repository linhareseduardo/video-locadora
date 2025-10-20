# 🤖 INSTRUÇÕES PARA JULES (IA ASSISTANT)

## 📋 ORDEM DE LEITURA OBRIGATÓRIA

Você recebeu 4 arquivos de documentação/prompt. **Leia nesta ordem:**

### 1️⃣ PRIMEIRO: `environment.md` ⭐
**POR QUÊ:** Define toda a infraestrutura Docker, estrutura de pastas, configurações VSCode, Makefile, e ambiente Windows.

**O QUE CONTÉM:**
- Docker Compose completo com todos os serviços
- Dockerfiles para frontend e backend
- Estrutura de pastas do projeto
- Extensões VSCode necessárias
- Makefile com comandos facilitadores
- Configurações de ambiente (.env)
- Troubleshooting para Windows
- Portas utilizadas
- Fluxo de trabalho

**AÇÃO:** Entenda a infraestrutura antes de criar código.

---

### 2️⃣ SEGUNDO: `api.md` 🌐
**POR QUÊ:** Define o contrato entre frontend e backend. Todos os endpoints, requests, responses, autenticação.

**O QUE CONTÉM:**
- Especificação completa da API REST
- Autenticação Bearer Token (Sanctum)
- Todos os endpoints documentados com exemplos
- Códigos HTTP
- CORS e Rate Limiting
- Formato de request/response
- Error handling

**AÇÃO:** Use isso como contrato. Backend implementa, Frontend consome.

---

### 3️⃣ TERCEIRO: `back.md` ⚙️
**POR QUÊ:** Instruções detalhadas para criar o backend Laravel.

**O QUE CONTÉM:**
- Stack: Laravel 11, PHP 8.3, MySQL, Redis
- Arquitetura limpa (Repository, Service, Action patterns)
- Models, Controllers, Requests, Resources
- Jobs, Events, Listeners, Observers
- Policies e Permissions (Spatie)
- Seeders e Factories
- Testes (PHPUnit/Pest)
- Dockerfile multi-stage

**AÇÃO:** Crie TODO o backend seguindo essas instruções.

---

### 4️⃣ QUARTO: `front.md` 🎨
**POR QUÊ:** Instruções detalhadas para criar o frontend Vue.js.

**O QUE CONTÉM:**
- Stack: Vue 3, TypeScript, Vite, Pinia, Vue Router, Tailwind
- Composables, Stores, Services
- Componentes reutilizáveis
- Autenticação com Bearer Token
- Validação com VeeValidate + Zod
- Testes (Vitest)
- Dockerfile multi-stage

**AÇÃO:** Crie TODO o frontend seguindo essas instruções.

---

## 🎯 FLUXO DE TRABALHO PARA JULES

### ETAPA 1: Entender o Ambiente ✅
```
1. Ler environment.md completamente
2. Entender estrutura Docker
3. Visualizar estrutura de pastas
4. Entender como os serviços se comunicam
```

### ETAPA 2: Entender o Contrato ✅
```
1. Ler api.md completamente
2. Mapear todos os endpoints
3. Entender autenticação Bearer Token
4. Entender formato de requests/responses
```

### ETAPA 3: Criar Backend ✅
```
1. Criar estrutura de pastas do Laravel
2. Criar migrations (banco de dados)
3. Criar Models com relationships
4. Criar Repositories e Services
5. Criar Controllers e Requests
6. Criar Resources (API responses)
7. Criar Policies e Gates
8. Criar Jobs e Events
9. Criar Seeders e Factories
10. Criar Testes
11. Criar Dockerfile
12. Criar .env.example
```

### ETAPA 4: Criar Frontend ✅
```
1. Criar estrutura de pastas do Vue
2. Configurar Vite + TypeScript
3. Configurar Pinia stores
4. Configurar Vue Router
5. Criar serviços de API (Axios)
6. Criar composables (useAuth, useApi, etc)
7. Criar componentes comuns
8. Criar páginas/views
9. Criar validações (Zod schemas)
10. Criar testes
11. Criar Dockerfile
12. Criar .env.local.example
```

### ETAPA 5: Integração e Testes ✅
```
1. Garantir que backend responde nos endpoints corretos
2. Garantir que frontend consome os endpoints corretos
3. Testar autenticação Bearer Token
4. Testar CORS
5. Testar todas as funcionalidades
6. Garantir que Docker funciona
```

---

## 🚨 PONTOS CRÍTICOS

### ❌ NÃO FAÇA:
- ❌ Criar código sem ler os prompts primeiro
- ❌ Ignorar instruções de Docker
- ❌ Usar versões antigas das tecnologias
- ❌ Pular testes
- ❌ Esquecer de configurar CORS
- ❌ Esquecer de configurar Bearer Token
- ❌ Usar localhost direto nos containers (use nomes dos serviços)
- ❌ Ignorar configurações de Windows/WSL 2

### ✅ FAÇA:
- ✅ Leia TUDO antes de começar
- ✅ Use as versões mais recentes
- ✅ Siga a estrutura de pastas definida
- ✅ Implemente TODOS os endpoints
- ✅ Crie componentes reutilizáveis
- ✅ Use TypeScript com tipagem forte
- ✅ Use PHP 8.3 type hints
- ✅ Crie testes
- ✅ Configure Docker corretamente
- ✅ Configure CORS para frontend e backend conversarem
- ✅ Use Bearer Token para autenticação
- ✅ Seja opinativo e tome decisões técnicas

---

## 🔑 CONFIGURAÇÕES IMPORTANTES

### Backend Laravel (.env)
```env
DB_HOST=mysql          # Nome do container, não localhost!
REDIS_HOST=redis       # Nome do container, não localhost!
MAIL_HOST=mailhog      # Para emails de desenvolvimento
SANCTUM_STATEFUL_DOMAINS=localhost:5173
SESSION_DOMAIN=localhost
```

### Frontend Vue (.env.local)
```env
VITE_API_URL=http://localhost:8000/api/v1  # Acesso externo
```

### Docker Compose
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:8000`
- MySQL: `localhost:3306` (host) ou `mysql:3306` (containers)
- Redis: `localhost:6379` (host) ou `redis:6379` (containers)

### CORS (Laravel)
```php
'allowed_origins' => ['http://localhost:5173'],
'supports_credentials' => true,
```

### Vite Config (Hot Reload no Windows)
```typescript
server: {
  host: '0.0.0.0',
  watch: {
    usePolling: true // OBRIGATÓRIO para Windows/Docker
  }
}
```

---

## 📁 ESTRUTURA FINAL ESPERADA

```
video-locadora/
├── frontend/                    # Vue.js 3 + TypeScript
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── stores/
│   │   ├── services/
│   │   ├── router/
│   │   └── types/
│   ├── Dockerfile
│   ├── package.json
│   └── vite.config.ts
│
├── backend/                     # Laravel 11 + PHP 8.3
│   ├── app/
│   │   ├── Http/
│   │   ├── Models/
│   │   ├── Services/
│   │   ├── Repositories/
│   │   └── Actions/
│   ├── database/
│   ├── Dockerfile
│   └── composer.json
│
├── docker/                      # Configs Docker
├── .vscode/                     # VSCode settings
├── docker-compose.yml
├── Makefile
├── README.md
├── environment.md
├── api.md
├── back.md
└── front.md
```

---

## ✨ CHECKLIST FINAL

Antes de considerar o trabalho completo, verifique:

### Backend ✅
- [ ] Todas as migrations criadas
- [ ] Todos os models com relationships
- [ ] Todos os endpoints implementados conforme `api.md`
- [ ] Autenticação Sanctum funcionando
- [ ] Policies e permissions configuradas
- [ ] Jobs e Events criados
- [ ] Seeders com dados de exemplo
- [ ] Factories para testes
- [ ] Testes unitários e de integração
- [ ] Dockerfile multi-stage funcional
- [ ] CORS configurado corretamente

### Frontend ✅
- [ ] Todas as páginas criadas
- [ ] Componentes reutilizáveis
- [ ] Stores Pinia configuradas
- [ ] Rotas e guards implementadas
- [ ] Serviços de API com Axios
- [ ] Interceptors para Bearer Token
- [ ] Validação de formulários (Zod)
- [ ] Temas dark/light mode
- [ ] Testes unitários
- [ ] Dockerfile multi-stage funcional
- [ ] Hot reload funcionando

### Docker ✅
- [ ] docker-compose.yml funcional
- [ ] Todos os serviços sobem corretamente
- [ ] Backend se conecta ao MySQL
- [ ] Backend se conecta ao Redis
- [ ] Frontend acessa Backend via API
- [ ] PhpMyAdmin funciona
- [ ] Mailhog funciona
- [ ] Hot reload funciona em ambos

---

## 🎓 BOAS PRÁTICAS OBRIGATÓRIAS

### Código
- Clean Code principles
- SOLID principles
- DRY (Don't Repeat Yourself)
- KISS (Keep It Simple, Stupid)
- Naming conventions consistentes
- Comentários apenas quando necessário

### Segurança
- Validação em frontend E backend
- Sanitização de inputs
- Proteção contra XSS, CSRF, SQL Injection
- Bearer Token em todas requisições autenticadas
- Rate limiting
- CORS configurado corretamente

### Performance
- Lazy loading de componentes e rotas
- Eager loading no backend (evitar N+1)
- Cache estratégico
- Paginação
- Otimização de queries
- Bundle size otimizado

### Testes
- Cobertura mínima: Frontend 70%, Backend 80%
- Testes unitários
- Testes de integração
- Testes de API

---

## 🚀 COMANDOS PARA INICIAR

Depois de criar tudo, o desenvolvedor executará:

```powershell
# Setup inicial
make install

# Iniciar ambiente
make up

# Ver logs
make logs

# Acessar
# Frontend: http://localhost:5173
# Backend: http://localhost:8000
# PhpMyAdmin: http://localhost:8080
```

---

## 📞 MENSAGEM FINAL

**Jules**, você tem TODAS as informações necessárias para criar um sistema production-ready de video locadora. Siga as instruções à risca, tome decisões técnicas baseadas em sua experiência como desenvolvedor SENIOR, e crie código limpo, testado e documentado.

**Boa sorte! 🚀**

---

*Criado para o projeto Video Locadora - Eduardo Linhares (@linhareseduardo)*
