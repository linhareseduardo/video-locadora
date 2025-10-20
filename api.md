# PROMPT - API REST - SISTEMA DE VIDEO LOCADORA

## CONTEXTO
Você é um arquiteto de APIs REST SENIOR com mais de 10 anos de experiência. Você domina profundamente REST principles, API design, segurança, versionamento, documentação, performance, escalabilidade e todas as melhores práticas de APIs modernas.

## AMBIENTE DE DESENVOLVIMENTO
- **Sistema Operacional**: Windows 10/11 com WSL 2
- **IDE**: Visual Studio Code
- **Containerização**: Docker + Docker Compose
- **LEIA O ARQUIVO**: `environment.md` para configuração completa do ambiente

## OBJETIVO
Definir e documentar a **API REST completa** do sistema de video locadora com autenticação **Bearer Token**, seguindo padrões RESTful, boas práticas de segurança, e integração perfeita entre o frontend Vue.js e o backend Laravel.

A API deve ser **100% compatível com Docker** e seguir a estrutura definida em `environment.md`.

## REQUISITOS TÉCNICOS

### Padrões e Especificações
- **REST Level 2** (Resources, HTTP verbs, HTTP status codes)
- **JSON API** ou formato JSON padrão
- **Bearer Token Authentication** (Laravel Sanctum)
- **OpenAPI 3.1** (Swagger) para documentação
- **Semantic Versioning** (API v1, v2, etc)
- **CORS** configurado corretamente
- **Rate Limiting** por endpoint
- **HATEOAS** (opcional, mas recomendado para links de navegação)

### Base URL
```
Development: http://localhost:8000/api/v1
Production:  https://api.videolocadora.com/v1
```

## ESTRUTURA DE AUTENTICAÇÃO

### 1. Endpoints de Autenticação

#### Register
```http
POST /api/v1/auth/register
Content-Type: application/json

Request:
{
  "name": "João Silva",
  "email": "joao@example.com",
  "password": "senhaSegura123",
  "password_confirmation": "senhaSegura123",
  "phone": "(11) 98765-4321",
  "cpf": "123.456.789-00",
  "address": "Rua das Flores, 123",
  "city": "São Paulo",
  "state": "SP",
  "zip_code": "01234-567"
}

Response 201 Created:
{
  "success": true,
  "message": "Usuário cadastrado com sucesso",
  "data": {
    "user": {
      "id": 1,
      "name": "João Silva",
      "email": "joao@example.com",
      "phone": "(11) 98765-4321",
      "role": "cliente"
    },
    "token": "1|laravel_sanctum_token_here"
  }
}
```

#### Login
```http
POST /api/v1/auth/login
Content-Type: application/json

Request:
{
  "email": "joao@example.com",
  "password": "senhaSegura123"
}

Response 200 OK:
{
  "success": true,
  "message": "Login realizado com sucesso",
  "data": {
    "user": {
      "id": 1,
      "name": "João Silva",
      "email": "joao@example.com",
      "role": "cliente",
      "permissions": ["view-movies", "create-rentals"]
    },
    "token": "1|laravel_sanctum_token_here",
    "token_type": "Bearer",
    "expires_in": 3600
  }
}

Response 401 Unauthorized:
{
  "success": false,
  "message": "Credenciais inválidas"
}
```

#### Logout
```http
POST /api/v1/auth/logout
Authorization: Bearer {token}

Response 200 OK:
{
  "success": true,
  "message": "Logout realizado com sucesso"
}
```

#### Get Authenticated User
```http
GET /api/v1/auth/me
Authorization: Bearer {token}

Response 200 OK:
{
  "success": true,
  "data": {
    "id": 1,
    "name": "João Silva",
    "email": "joao@example.com",
    "phone": "(11) 98765-4321",
    "role": "cliente",
    "permissions": ["view-movies", "create-rentals"],
    "created_at": "2025-01-15T10:30:00Z"
  }
}
```

#### Refresh Token
```http
POST /api/v1/auth/refresh
Authorization: Bearer {token}

Response 200 OK:
{
  "success": true,
  "data": {
    "token": "2|new_laravel_sanctum_token_here",
    "token_type": "Bearer",
    "expires_in": 3600
  }
}
```

#### Forgot Password
```http
POST /api/v1/auth/forgot-password
Content-Type: application/json

Request:
{
  "email": "joao@example.com"
}

Response 200 OK:
{
  "success": true,
  "message": "Link de recuperação enviado para seu email"
}
```

#### Reset Password
```http
POST /api/v1/auth/reset-password
Content-Type: application/json

Request:
{
  "email": "joao@example.com",
  "token": "reset_token_from_email",
  "password": "novaSenha123",
  "password_confirmation": "novaSenha123"
}

Response 200 OK:
{
  "success": true,
  "message": "Senha alterada com sucesso"
}
```

## ENDPOINTS DE FILMES

### List Movies (Público)
```http
GET /api/v1/movies?page=1&per_page=20&search=matrix&genre=acao&sort=title&order=asc

Response 200 OK:
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Matrix",
      "slug": "matrix",
      "synopsis": "Um hacker descobre a verdade sobre sua realidade...",
      "genre": {
        "id": 5,
        "name": "Ficção Científica",
        "slug": "ficcao-cientifica"
      },
      "director": "Wachowski Sisters",
      "release_year": 1999,
      "duration": 136,
      "rating": 4.8,
      "cover_image": {
        "original": "https://cdn.example.com/movies/matrix.jpg",
        "thumbnail": "https://cdn.example.com/movies/matrix_thumb.jpg",
        "medium": "https://cdn.example.com/movies/matrix_medium.jpg"
      },
      "trailer_url": "https://youtube.com/watch?v=...",
      "daily_price": 5.99,
      "available": true,
      "stock_available": 3,
      "featured": true,
      "average_rating": 4.8,
      "total_reviews": 245
    }
  ],
  "meta": {
    "current_page": 1,
    "last_page": 10,
    "per_page": 20,
    "total": 200,
    "from": 1,
    "to": 20
  },
  "links": {
    "first": "/api/v1/movies?page=1",
    "last": "/api/v1/movies?page=10",
    "prev": null,
    "next": "/api/v1/movies?page=2"
  }
}
```

### Get Movie Details (Público)
```http
GET /api/v1/movies/{id}

Response 200 OK:
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Matrix",
    "slug": "matrix",
    "synopsis": "Um hacker descobre a verdade sobre sua realidade e seu papel na guerra contra seus controladores.",
    "genre": {
      "id": 5,
      "name": "Ficção Científica",
      "slug": "ficcao-cientifica"
    },
    "director": "Wachowski Sisters",
    "release_year": 1999,
    "duration": 136,
    "rating": 4.8,
    "cover_image": {
      "original": "https://cdn.example.com/movies/matrix.jpg",
      "thumbnail": "https://cdn.example.com/movies/matrix_thumb.jpg"
    },
    "trailer_url": "https://youtube.com/watch?v=...",
    "daily_price": 5.99,
    "stock_total": 5,
    "stock_available": 3,
    "featured": true,
    "average_rating": 4.8,
    "total_reviews": 245,
    "reviews": [
      {
        "id": 1,
        "user": {
          "id": 2,
          "name": "Maria Santos"
        },
        "rating": 5,
        "comment": "Filme incrível!",
        "created_at": "2025-01-10T14:20:00Z"
      }
    ]
  }
}
```

### Create Movie (Admin)
```http
POST /api/v1/movies
Authorization: Bearer {admin_token}
Content-Type: multipart/form-data

Request (FormData):
{
  "title": "Inception",
  "synopsis": "Um ladrão que rouba segredos corporativos...",
  "genre_id": 5,
  "director": "Christopher Nolan",
  "release_year": 2010,
  "duration": 148,
  "daily_price": 6.99,
  "stock_total": 10,
  "cover_image": (file),
  "trailer_url": "https://youtube.com/watch?v=...",
  "featured": true
}

Response 201 Created:
{
  "success": true,
  "message": "Filme cadastrado com sucesso",
  "data": {
    "id": 50,
    "title": "Inception",
    "slug": "inception",
    // ... demais campos
  }
}
```

### Update Movie (Admin)
```http
PUT /api/v1/movies/{id}
Authorization: Bearer {admin_token}
Content-Type: application/json

Request:
{
  "title": "Inception - Edição Especial",
  "daily_price": 7.99,
  "stock_total": 15
}

Response 200 OK:
{
  "success": true,
  "message": "Filme atualizado com sucesso",
  "data": { /* dados atualizados */ }
}
```

### Delete Movie (Admin - Soft Delete)
```http
DELETE /api/v1/movies/{id}
Authorization: Bearer {admin_token}

Response 200 OK:
{
  "success": true,
  "message": "Filme removido com sucesso"
}
```

### Get Featured Movies (Público)
```http
GET /api/v1/movies/featured

Response 200 OK:
{
  "success": true,
  "data": [ /* array de filmes em destaque */ ]
}
```

## ENDPOINTS DE GÊNEROS

### List Genres (Público)
```http
GET /api/v1/genres

Response 200 OK:
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Ação",
      "slug": "acao",
      "description": "Filmes de ação e aventura",
      "movies_count": 45
    },
    {
      "id": 2,
      "name": "Comédia",
      "slug": "comedia",
      "description": "Filmes de comédia",
      "movies_count": 78
    }
  ]
}
```

### Get Movies by Genre (Público)
```http
GET /api/v1/genres/{id}/movies?page=1&per_page=20

Response 200 OK:
{
  "success": true,
  "data": [ /* array de filmes do gênero */ ],
  "meta": { /* paginação */ }
}
```

## ENDPOINTS DE LOCAÇÕES

### List My Rentals (Cliente)
```http
GET /api/v1/rentals?status=active&page=1
Authorization: Bearer {token}

Response 200 OK:
{
  "success": true,
  "data": [
    {
      "id": 1,
      "rental_number": "LOC-2025-00001",
      "rental_date": "2025-01-15T10:00:00Z",
      "expected_return_date": "2025-01-18T10:00:00Z",
      "actual_return_date": null,
      "status": "active",
      "items": [
        {
          "id": 1,
          "movie": {
            "id": 1,
            "title": "Matrix",
            "cover_image": "https://cdn.example.com/movies/matrix_thumb.jpg"
          },
          "daily_price": 5.99,
          "rental_days": 3,
          "subtotal": 17.97
        }
      ],
      "total_amount": 17.97,
      "late_fee": 0,
      "days_overdue": 0
    }
  ],
  "meta": { /* paginação */ }
}
```

### Get Rental Details (Cliente/Funcionário/Admin)
```http
GET /api/v1/rentals/{id}
Authorization: Bearer {token}

Response 200 OK:
{
  "success": true,
  "data": {
    "id": 1,
    "rental_number": "LOC-2025-00001",
    "user": {
      "id": 1,
      "name": "João Silva",
      "email": "joao@example.com"
    },
    "rental_date": "2025-01-15T10:00:00Z",
    "expected_return_date": "2025-01-18T10:00:00Z",
    "actual_return_date": null,
    "status": "active",
    "items": [ /* itens da locação */ ],
    "total_amount": 17.97,
    "late_fee": 0,
    "days_overdue": 0
  }
}
```

### Create Rental (Cliente)
```http
POST /api/v1/rentals
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "movies": [
    {
      "movie_id": 1,
      "rental_days": 3
    },
    {
      "movie_id": 5,
      "rental_days": 7
    }
  ]
}

Response 201 Created:
{
  "success": true,
  "message": "Locação criada com sucesso",
  "data": {
    "id": 1,
    "rental_number": "LOC-2025-00001",
    "rental_date": "2025-01-15T10:00:00Z",
    "expected_return_date": "2025-01-18T10:00:00Z",
    "status": "active",
    "items": [ /* itens */ ],
    "total_amount": 35.94
  }
}

Response 422 Unprocessable Entity:
{
  "success": false,
  "message": "Erro de validação",
  "errors": {
    "movies.0.movie_id": [
      "Este filme não está disponível em estoque"
    ]
  }
}
```

### Return Rental (Funcionário/Admin)
```http
PUT /api/v1/rentals/{id}/return
Authorization: Bearer {employee_token}
Content-Type: application/json

Request:
{
  "return_date": "2025-01-19T15:30:00Z",
  "notes": "Filme devolvido em perfeito estado"
}

Response 200 OK:
{
  "success": true,
  "message": "Devolução registrada com sucesso",
  "data": {
    "id": 1,
    "status": "returned",
    "actual_return_date": "2025-01-19T15:30:00Z",
    "days_overdue": 1,
    "late_fee": 1.20,
    "total_amount": 19.17
  }
}
```

### Cancel Rental (Cliente - apenas se status = pending)
```http
PUT /api/v1/rentals/{id}/cancel
Authorization: Bearer {token}

Response 200 OK:
{
  "success": true,
  "message": "Locação cancelada com sucesso"
}
```

### Get Active Rentals (Cliente)
```http
GET /api/v1/rentals/active
Authorization: Bearer {token}

Response 200 OK:
{
  "success": true,
  "data": [ /* locações ativas */ ]
}
```

### Get Overdue Rentals (Funcionário/Admin)
```http
GET /api/v1/rentals/overdue
Authorization: Bearer {employee_token}

Response 200 OK:
{
  "success": true,
  "data": [ /* locações atrasadas */ ]
}
```

## ENDPOINTS DE AVALIAÇÕES

### Get Movie Reviews (Público)
```http
GET /api/v1/movies/{id}/reviews?page=1&per_page=10

Response 200 OK:
{
  "success": true,
  "data": [
    {
      "id": 1,
      "user": {
        "id": 2,
        "name": "Maria Santos"
      },
      "rating": 5,
      "comment": "Filme excelente! Recomendo muito!",
      "created_at": "2025-01-10T14:20:00Z"
    }
  ],
  "meta": { /* paginação */ }
}
```

### Create Review (Cliente - apenas quem alugou)
```http
POST /api/v1/movies/{id}/reviews
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "rating": 5,
  "comment": "Filme incrível!"
}

Response 201 Created:
{
  "success": true,
  "message": "Avaliação criada com sucesso",
  "data": {
    "id": 1,
    "rating": 5,
    "comment": "Filme incrível!",
    "created_at": "2025-01-15T16:45:00Z"
  }
}

Response 403 Forbidden:
{
  "success": false,
  "message": "Você precisa ter alugado este filme para avaliá-lo"
}
```

### Update Review (Cliente - própria review)
```http
PUT /api/v1/reviews/{id}
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "rating": 4,
  "comment": "Muito bom, mas esperava mais"
}

Response 200 OK:
{
  "success": true,
  "message": "Avaliação atualizada com sucesso",
  "data": { /* review atualizada */ }
}
```

### Delete Review (Cliente - própria review)
```http
DELETE /api/v1/reviews/{id}
Authorization: Bearer {token}

Response 200 OK:
{
  "success": true,
  "message": "Avaliação removida com sucesso"
}
```

## ENDPOINTS ADMINISTRATIVOS

### Dashboard Metrics (Admin/Funcionário)
```http
GET /api/v1/admin/dashboard
Authorization: Bearer {admin_token}

Response 200 OK:
{
  "success": true,
  "data": {
    "rentals": {
      "today": 15,
      "week": 87,
      "month": 345,
      "active": 120,
      "overdue": 8
    },
    "revenue": {
      "today": 450.50,
      "week": 3250.75,
      "month": 15890.00
    },
    "movies": {
      "total": 500,
      "available": 450,
      "low_stock": 12
    },
    "users": {
      "total": 1250,
      "new_this_month": 45
    },
    "top_movies": [
      {
        "id": 1,
        "title": "Matrix",
        "total_rentals": 89
      }
    ],
    "top_customers": [
      {
        "id": 5,
        "name": "João Silva",
        "total_rentals": 25
      }
    ]
  }
}
```

### Rental Reports (Admin/Funcionário)
```http
GET /api/v1/admin/reports/rentals?start_date=2025-01-01&end_date=2025-01-31&status=all
Authorization: Bearer {admin_token}

Response 200 OK:
{
  "success": true,
  "data": {
    "summary": {
      "total_rentals": 345,
      "total_revenue": 15890.00,
      "average_rental_value": 46.06
    },
    "by_status": {
      "active": 120,
      "returned": 215,
      "overdue": 8,
      "cancelled": 2
    },
    "rentals": [ /* lista detalhada */ ]
  }
}
```

### Movie Reports (Admin/Funcionário)
```http
GET /api/v1/admin/reports/movies?period=month
Authorization: Bearer {admin_token}

Response 200 OK:
{
  "success": true,
  "data": {
    "most_rented": [
      {
        "movie_id": 1,
        "title": "Matrix",
        "total_rentals": 89,
        "revenue": 4250.11
      }
    ],
    "least_rented": [ /* menos alugados */ ],
    "by_genre": [
      {
        "genre": "Ação",
        "total_rentals": 125,
        "revenue": 6890.50
      }
    ]
  }
}
```

### User Management (Admin)
```http
GET /api/v1/users?page=1&role=cliente&search=joão
Authorization: Bearer {admin_token}

Response 200 OK:
{
  "success": true,
  "data": [ /* lista de usuários */ ],
  "meta": { /* paginação */ }
}
```

```http
PUT /api/v1/users/{id}
Authorization: Bearer {admin_token}

Request:
{
  "name": "João Silva Santos",
  "phone": "(11) 99999-9999",
  "active": true
}

Response 200 OK:
{
  "success": true,
  "message": "Usuário atualizado com sucesso",
  "data": { /* usuário atualizado */ }
}
```

```http
POST /api/v1/users/{id}/assign-role
Authorization: Bearer {admin_token}

Request:
{
  "role": "funcionario"
}

Response 200 OK:
{
  "success": true,
  "message": "Role atribuída com sucesso"
}
```

## CÓDIGOS DE STATUS HTTP

### Success
- `200 OK` - Requisição bem-sucedida (GET, PUT, DELETE)
- `201 Created` - Recurso criado com sucesso (POST)
- `204 No Content` - Sucesso sem conteúdo de retorno

### Client Errors
- `400 Bad Request` - Requisição mal formada
- `401 Unauthorized` - Não autenticado (token ausente/inválido)
- `403 Forbidden` - Autenticado mas sem permissão
- `404 Not Found` - Recurso não encontrado
- `422 Unprocessable Entity` - Erros de validação
- `429 Too Many Requests` - Rate limit excedido

### Server Errors
- `500 Internal Server Error` - Erro no servidor
- `503 Service Unavailable` - Serviço temporariamente indisponível

## SEGURANÇA

### Rate Limiting
```
Autenticação: 5 req/min
Públicas: 60 req/min
Autenticadas: 120 req/min
Admin: 300 req/min
```

### Headers de Segurança
```
Authorization: Bearer {token}
Content-Type: application/json
Accept: application/json
X-Requested-With: XMLHttpRequest
```

### CORS
```
Access-Control-Allow-Origin: http://localhost:5173 (dev)
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Authorization, Content-Type, Accept
Access-Control-Max-Age: 86400
```

## VERSIONAMENTO

### URL Versioning
```
v1: /api/v1/* (versão atual)
v2: /api/v2/* (futuro)
```

### Deprecation Policy
- Avisos com 6 meses de antecedência
- Header: `X-API-Deprecated: true`
- Header: `X-API-Sunset: 2025-12-31`

## DOCUMENTAÇÃO

### OpenAPI/Swagger
- Documentação interativa em `/api/documentation`
- Spec OpenAPI 3.1 em `/api/v1/openapi.json`
- Postman Collection exportável
- Insomnia Collection exportável

### Response Examples
- Todos os endpoints documentados com exemplos
- Casos de sucesso e erro
- Schemas de validação

## PERFORMANCE

### Caching
```
Cache-Control: public, max-age=300 (5 min) - Listagens
Cache-Control: public, max-age=3600 (1 hora) - Detalhes de filmes
Cache-Control: no-cache - Dados do usuário
ETag: {hash} - Para validação de cache
```

### Pagination
```
Default: 20 itens por página
Max: 100 itens por página
```

### Filtering e Sorting
```
?search=matrix
?genre=acao
?sort=title&order=asc
?featured=true
?available=true
```

## MONITORAMENTO

### Health Check
```http
GET /api/health

Response 200 OK:
{
  "status": "healthy",
  "timestamp": "2025-01-15T10:30:00Z",
  "services": {
    "database": "up",
    "cache": "up",
    "queue": "up"
  }
}
```

### API Status
```http
GET /api/status

Response 200 OK:
{
  "version": "1.0.0",
  "environment": "production",
  "uptime": 172800
}
```

## DECISÕES TÉCNICAS AUTOMÁTICAS QUE VOCÊ DEVE TOMAR

1. **Formato de datas**: ISO 8601 (UTC)
2. **Formato de valores monetários**: Decimal (2 casas)
3. **Paginação**: Cursor-based ou offset-based
4. **Ordenação padrão**: Mais relevante primeiro
5. **Filtros disponíveis**: Quais e como aplicar
6. **Rate limits específicos**: Por endpoint
7. **Cache strategy**: O que cachear e TTL
8. **Error messages**: Padronização e localização (pt-BR)
9. **Webhooks**: Para eventos importantes (opcional)
10. **API Analytics**: Tracking de uso

## INTEGRAÇÃO

### Frontend Vue.js (front.md)
- Todos os endpoints prontos para consumo
- Axios interceptors configurados
- Bearer token em todas as requisições autenticadas
- Tratamento de erros padronizado

### Backend Laravel (back.md)
- Implementação de todos os endpoints
- Validações server-side
- Policies e permissions
- Rate limiting configurado

## ENTREGÁVEIS

1. Documentação OpenAPI 3.1 completa
2. Postman Collection
3. Insomnia Collection
4. Exemplos de requisições e respostas
5. Guia de autenticação Bearer Token
6. Guia de erros padronizados
7. Changelog da API
8. Guia de migração entre versões
9. **Documentação de CORS** para Docker
10. **Exemplos de requisições** do frontend Vue para backend Laravel via Docker

## CONFIGURAÇÃO DOCKER

### URLs no Ambiente Docker
```bash
# Desenvolvimento (Docker Compose)
Frontend → Backend: http://backend:8000/api/v1
Backend → MySQL:    mysql:3306
Backend → Redis:    redis:6379

# Acesso externo (Host Windows)
Frontend: http://localhost:5173
Backend:  http://localhost:8000
PhpMyAdmin: http://localhost:8080
```

### CORS Configuration
```php
// Laravel config/cors.php
'allowed_origins' => [
    'http://localhost:5173',  // Frontend Vite dev server
    'http://frontend:5173',   // Frontend Docker interno
],
'supports_credentials' => true,
```

### Axios Configuration (Frontend)
```typescript
// services/api.ts
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // http://localhost:8000/api/v1
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true, // IMPORTANTE para Sanctum
});
```

## INSTRUÇÕES FINAIS

- **DOCUMENTE TUDO**: Cada endpoint com exemplos detalhados
- **SEJA CONSISTENTE**: Padrões em toda a API
- **PENSE NA DX**: Developer Experience é fundamental
- **SEGURANÇA FIRST**: Todas as práticas de segurança
- **COMPLEMENTE PERFEITAMENTE**: Com frontend (front.md) e backend (back.md)
- **VERSIONAMENTO CLARO**: Preparado para evolução
- **ERRO AMIGÁVEL**: Mensagens claras e acionáveis em pt-BR
- **PERFORMANCE**: Cache, pagination, rate limiting
- **DOCKER READY**: URLs e configurações para ambiente containerizado
- **WINDOWS COMPATIBLE**: Funciona perfeitamente em Windows + WSL 2
- **TESTÁVEL**: Fácil de testar via Postman/Insomnia

**REFERÊNCIAS IMPORTANTES:**
- Leia `environment.md` para entender a estrutura Docker completa
- Siga `front.md` para entender as necessidades do frontend
- Siga `back.md` para implementação Laravel

**COMECE AGORA e defina a API completa!**
