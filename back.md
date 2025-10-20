# PROMPT - BACKEND LARAVEL - SISTEMA DE VIDEO LOCADORA

## CONTEXTO
Você é um desenvolvedor Laravel SENIOR com mais de 10 anos de experiência. Você domina profundamente todas as boas práticas, padrões de projeto, arquitetura limpa, SOLID, DDD, TDD, segurança, performance e escalabilidade no desenvolvimento backend moderno.

## AMBIENTE DE DESENVOLVIMENTO
- **Sistema Operacional**: Windows 10/11 com WSL 2
- **IDE**: Visual Studio Code
- **Containerização**: Docker + Docker Compose
- **LEIA O ARQUIVO**: `environment.md` para configuração completa do ambiente

## OBJETIVO
Criar o BACKEND completo de um sistema de video locadora usando **Laravel 11** (versão mais recente) seguindo arquitetura limpa, design patterns, e todas as melhores práticas da comunidade PHP/Laravel.

O projeto deve ser **100% compatível com Docker** e seguir a estrutura definida em `environment.md`.

## REQUISITOS TÉCNICOS

### Stack Obrigatória (Versões Mais Recentes)
- **Laravel 12** (framework principal)
- **PHP 8.3+** (versão mais recente)
- **MySQL 8.0+** ou **PostgreSQL 16+** (banco de dados)
- **Laravel Sanctum** (autenticação API com Bearer tokens)
- **Laravel Queue** (processamento assíncrono)
- **Laravel Scheduler** (tarefas agendadas)
- **Spatie Laravel Permission** (gerenciamento de roles e permissions)
- **Laravel Telescope** (debugging em desenvolvimento)
- **Laravel Horizon** (monitoramento de filas)
- **PHPUnit / Pest** (testes)
- **Laravel Pint** (code styling)
- **Larastan / PHPStan** (análise estática)

### Arquitetura e Estrutura

```
app/
├── Actions/              # Action classes (casos de uso específicos)
├── Console/              # Comandos Artisan
├── Data/                 # Data Transfer Objects (DTOs)
├── Enums/                # Enumerations
├── Events/               # Eventos do sistema
├── Exceptions/           # Exception handlers customizados
├── Helpers/              # Helper functions
├── Http/
│   ├── Controllers/      # Controllers (finos, apenas routing)
│   ├── Middleware/       # Middlewares customizados
│   ├── Requests/         # Form Requests (validação)
│   └── Resources/        # API Resources (transformação de dados)
├── Jobs/                 # Jobs assíncronos
├── Listeners/            # Event listeners
├── Mail/                 # Classes de email
├── Models/               # Eloquent Models
├── Notifications/        # Notificações
├── Observers/            # Model observers
├── Policies/             # Authorization policies
├── Providers/            # Service providers
├── Repositories/         # Repository pattern (abstração de dados)
├── Services/             # Business logic services
└── Traits/               # Traits reutilizáveis

database/
├── factories/            # Model factories para testes
├── migrations/           # Migrations do banco
└── seeders/              # Seeders com dados iniciais

tests/
├── Feature/              # Testes de integração
└── Unit/                 # Testes unitários
```

## FUNCIONALIDADES PRINCIPAIS

### 1. AUTENTICAÇÃO E AUTORIZAÇÃO

#### Roles e Permissões (Spatie)
- **Roles**: Cliente, Funcionário, Administrador
- **Permissões granulares**: 
  - Clientes: visualizar filmes, criar locações, ver próprias locações
  - Funcionários: tudo de cliente + gerenciar locações + devoluções
  - Administradores: acesso total ao sistema

#### Endpoints de Autenticação
- `POST /api/auth/register` - Registro de novo usuário (cliente)
- `POST /api/auth/login` - Login (retorna Bearer token)
- `POST /api/auth/logout` - Logout (revoga token)
- `POST /api/auth/refresh` - Refresh token
- `GET /api/auth/me` - Dados do usuário autenticado
- `POST /api/auth/forgot-password` - Solicitar recuperação de senha
- `POST /api/auth/reset-password` - Resetar senha

### 2. GESTÃO DE FILMES

#### Model: Movie
- `id`, `title`, `slug`, `synopsis`, `genre_id`, `director`, `release_year`, `duration`, `rating`, `cover_image`, `trailer_url`, `daily_price`, `stock_total`, `stock_available`, `featured`, `active`, `created_at`, `updated_at`, `deleted_at`

#### Endpoints
- `GET /api/movies` - Listar filmes (paginado, com filtros, busca, ordenação)
- `GET /api/movies/{id}` - Detalhes de um filme
- `POST /api/movies` - Criar filme (admin)
- `PUT /api/movies/{id}` - Atualizar filme (admin)
- `DELETE /api/movies/{id}` - Deletar filme (admin - soft delete)
- `GET /api/movies/featured` - Filmes em destaque
- `GET /api/movies/search?q={query}` - Busca avançada

#### Recursos
- Upload de imagem de capa (otimização automática, múltiplos tamanhos)
- Slug automático baseado no título
- Soft deletes
- Validação completa de dados
- Eager loading de relacionamentos

### 3. GESTÃO DE GÊNEROS

#### Model: Genre
- `id`, `name`, `slug`, `description`, `created_at`, `updated_at`

#### Endpoints
- `GET /api/genres` - Listar gêneros
- `GET /api/genres/{id}/movies` - Filmes de um gênero

### 4. SISTEMA DE LOCAÇÃO

#### Model: Rental
- `id`, `user_id`, `rental_number`, `rental_date`, `expected_return_date`, `actual_return_date`, `status` (pending, active, overdue, returned, cancelled), `total_amount`, `late_fee`, `created_at`, `updated_at`

#### Model: RentalItem
- `id`, `rental_id`, `movie_id`, `daily_price`, `rental_days`, `subtotal`, `created_at`, `updated_at`

#### Endpoints
- `GET /api/rentals` - Minhas locações (cliente) ou todas (funcionário/admin)
- `GET /api/rentals/{id}` - Detalhes de uma locação
- `POST /api/rentals` - Criar nova locação (carrinho de filmes)
- `PUT /api/rentals/{id}/return` - Registrar devolução (funcionário/admin)
- `PUT /api/rentals/{id}/cancel` - Cancelar locação
- `GET /api/rentals/active` - Locações ativas
- `GET /api/rentals/overdue` - Locações atrasadas

#### Regras de Negócio
- Cliente não pode alugar filme que já tem em locação ativa
- Verificar disponibilidade de estoque ao criar locação
- Calcular automaticamente valor total baseado em dias
- Calcular multa por atraso (ex: 20% do valor diário por dia de atraso)
- Atualizar estoque ao criar/devolver locação
- Enviar notificações por email de confirmação e lembretes
- Job para verificar locações atrasadas diariamente

### 5. GESTÃO DE USUÁRIOS

#### Model: User
- `id`, `name`, `email`, `email_verified_at`, `password`, `phone`, `cpf`, `address`, `city`, `state`, `zip_code`, `active`, `remember_token`, `created_at`, `updated_at`

#### Endpoints (Admin)
- `GET /api/users` - Listar usuários
- `GET /api/users/{id}` - Detalhes de usuário
- `PUT /api/users/{id}` - Atualizar usuário
- `PUT /api/users/{id}/toggle-status` - Ativar/desativar usuário
- `POST /api/users/{id}/assign-role` - Atribuir role

### 6. DASHBOARD E RELATÓRIOS (Admin/Funcionário)

#### Endpoints
- `GET /api/admin/dashboard` - Métricas gerais
  - Total de locações (hoje, semana, mês)
  - Faturamento (hoje, semana, mês)
  - Filmes mais alugados
  - Clientes mais ativos
  - Locações atrasadas
  - Estoque baixo

- `GET /api/admin/reports/rentals` - Relatório de locações (filtros por data, status, cliente)
- `GET /api/admin/reports/movies` - Relatório de filmes mais alugados
- `GET /api/admin/reports/revenue` - Relatório de faturamento

### 7. AVALIAÇÕES DE FILMES

#### Model: Review
- `id`, `user_id`, `movie_id`, `rating` (1-5), `comment`, `approved`, `created_at`, `updated_at`

#### Endpoints
- `GET /api/movies/{id}/reviews` - Reviews de um filme
- `POST /api/movies/{id}/reviews` - Criar review (apenas clientes que alugaram)
- `PUT /api/reviews/{id}` - Atualizar própria review
- `DELETE /api/reviews/{id}` - Deletar própria review
- `PUT /api/reviews/{id}/approve` - Aprovar review (admin)

## BOAS PRÁTICAS OBRIGATÓRIAS

### 1. Arquitetura e Design Patterns

#### Repository Pattern
```php
interface MovieRepositoryInterface {
    public function all();
    public function find(int $id);
    public function create(array $data);
    public function update(int $id, array $data);
    public function delete(int $id);
    public function findBySlug(string $slug);
    public function searchWithFilters(array $filters);
}
```

#### Service Layer
```php
class RentalService {
    public function createRental(User $user, array $movieIds, int $days);
    public function processReturn(Rental $rental);
    public function calculateLateFee(Rental $rental);
    public function checkOverdueRentals();
}
```

#### Action Classes
```php
class CreateRentalAction {
    public function execute(CreateRentalData $data): Rental;
}
```

#### DTOs (Data Transfer Objects)
```php
class CreateRentalData {
    public function __construct(
        public int $userId,
        public array $movieIds,
        public int $rentalDays,
    ) {}
}
```

### 2. Validação e Form Requests

```php
class StoreMovieRequest extends FormRequest {
    public function rules(): array;
    public function authorize(): bool;
    public function messages(): array;
}
```

### 3. API Resources

```php
class MovieResource extends JsonResource;
class MovieCollection extends ResourceCollection;
```

### 4. Tratamento de Erros

- Exception Handler customizado
- Responses padronizadas JSON
- Logging estruturado
- Códigos HTTP corretos (200, 201, 400, 401, 403, 404, 422, 500)

### 5. Segurança

- Rate limiting em rotas de API
- CORS configurado corretamente
- Validação e sanitização de inputs
- SQL Injection protection (Eloquent)
- XSS protection
- CSRF protection (quando aplicável)
- Password hashing (bcrypt)
- Proteção contra enumeração de usuários

### 6. Performance

- Eager loading para evitar N+1
- Query optimization
- Database indexing
- Caching (Redis) para queries frequentes
- Queue para operações pesadas
- Pagination em listagens
- API throttling

### 7. Testes

```php
// Feature Tests
- Teste de autenticação completa
- Teste de CRUD de filmes
- Teste de criação de locação
- Teste de cálculo de multas
- Teste de permissões

// Unit Tests
- Teste de services
- Teste de actions
- Teste de cálculos
- Teste de regras de negócio
```

### 8. Observability

- Laravel Telescope (desenvolvimento)
- Laravel Horizon (filas)
- Logs estruturados
- Monitoring de performance
- Health check endpoint

### 9. Database

#### Migrations
- Migrations versionadas e organizadas
- Foreign keys e constraints
- Indexes estratégicos
- Soft deletes onde aplicável

#### Seeders
- Seeder de roles e permissions
- Seeder de gêneros
- Seeder de filmes de exemplo
- Seeder de usuário admin

#### Factories
- Factories para todos os models
- Faker com dados realistas

### 10. Jobs e Queues

```php
- SendRentalConfirmationEmail (após criar locação)
- SendReturnReminderEmail (1 dia antes do prazo)
- SendOverdueNotificationEmail (quando atrasar)
- CheckOverdueRentals (rodar diariamente via scheduler)
- OptimizeMovieImages (ao fazer upload)
```

### 11. Events e Listeners

```php
Events:
- RentalCreated
- RentalReturned
- MovieRented
- UserRegistered

Listeners:
- SendRentalConfirmation
- UpdateMovieStock
- SendWelcomeEmail
```

### 12. API Versioning

- Versionamento de API (v1, v2) preparado para futuro
- Rotas organizadas em `api.php`

### 13. Documentação

- PHPDoc em todos os métodos
- README com instruções de setup
- API documentation (Scribe ou similar)
- Postman/Insomnia collection

## DECISÕES TÉCNICAS AUTOMÁTICAS QUE VOCÊ DEVE TOMAR

1. **Estrutura de banco**: Definir todas as tabelas, colunas, tipos, índices, relacionamentos
2. **Validações**: Regras de validação para todos os endpoints
3. **Políticas de autorização**: Policies para cada recurso
4. **Estrutura de responses**: Formato padrão de JSON responses
5. **Estratégia de cache**: O que cachear e por quanto tempo
6. **Configuração de filas**: Quais jobs criar e quando executar
7. **Rate limiting**: Limites por rota
8. **Seeders**: Dados iniciais necessários
9. **Enums**: Status, roles, tipos (usar PHP 8.3 enums)
10. **Convenções**: Naming, structure, commit patterns

## INTEGRAÇÃO COM FRONTEND

### Headers CORS
```php
- Configurar CORS para aceitar requisições do frontend Vue
- Permitir headers: Authorization, Content-Type, Accept
- Permitir métodos: GET, POST, PUT, DELETE, OPTIONS
```

### Response Format Padrão
```json
{
  "success": true,
  "data": {},
  "message": "Success message",
  "meta": {
    "current_page": 1,
    "total": 100
  }
}

{
  "success": false,
  "message": "Error message",
  "errors": {
    "field": ["Error detail"]
  }
}
```

## ENTREGÁVEIS

1. Estrutura completa do Laravel
2. Todas as migrations
3. Models com relationships, casts, accessors
4. Controllers, Requests, Resources
5. Services, Repositories, Actions
6. Policies e Gates
7. Jobs e Events
8. Seeders e Factories
9. Testes (Feature e Unit)
10. **Dockerfile multi-stage** (development e production)
11. **.dockerignore** otimizado
12. **php.ini** customizado
13. `.env.example` configurado para Docker
14. Documentação completa

## DOCKER SETUP OBRIGATÓRIO

### Dockerfile (Multi-stage)
Criar `backend/Dockerfile` seguindo o modelo em `environment.md`:
- **Stage 1 (development)**: PHP 8.3-FPM, Composer, extensões necessárias, hot reload
- **Stage 2 (production)**: Otimizado, sem dev dependencies, cache de rotas/config/views

### Extensões PHP Necessárias
```dockerfile
RUN docker-php-ext-install pdo_mysql mbstring exif pcntl bcmath gd zip
RUN pecl install redis && docker-php-ext-enable redis
```

### Variáveis de Ambiente (.env)
```env
# IMPORTANTE: Usar nomes de serviços Docker
DB_HOST=mysql          # Nome do container, não localhost
REDIS_HOST=redis       # Nome do container, não localhost
MAIL_HOST=mailhog      # Para desenvolvimento
QUEUE_CONNECTION=redis # Para filas

# CORS e Sanctum
SANCTUM_STATEFUL_DOMAINS=localhost:5173
SESSION_DOMAIN=localhost
```

### Composer Scripts
```json
{
  "scripts": {
    "post-autoload-dump": [
      "Illuminate\\Foundation\\ComposerScripts::postAutoloadDump",
      "@php artisan package:discover --ansi"
    ],
    "post-root-package-install": [
      "@php -r \"file_exists('.env') || copy('.env.example', '.env');\""
    ],
    "post-create-project-cmd": [
      "@php artisan key:generate --ansi"
    ]
  }
}
```

### Comando Artisan no Docker
```bash
# O Laravel deve servir em 0.0.0.0 para aceitar conexões externas
CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=8000"]
```

## CONFIGURAÇÃO CORS

### config/cors.php
```php
return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'],
    'allowed_methods' => ['*'],
    'allowed_origins' => ['http://localhost:5173'], // Frontend Vue
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => true,
];
```

## INSTRUÇÕES FINAIS

- **CRIE TODO O CÓDIGO**: Não sugira, IMPLEMENTE tudo do zero
- **SEJA OPINATIVO**: Tome decisões técnicas baseadas em sua experiência
- **USE LARAVEL 11**: Versão mais recente com todas as features novas
- **SIGA TODAS AS BOAS PRÁTICAS**: PSR-12, SOLID, Clean Code
- **CÓDIGO PRODUCTION-READY**: Pronto para deploy
- **COMPLEMENTE COM API**: Trabalha perfeitamente com a API descrita em `api.md`
- **COMPLEMENTE COM FRONTEND**: Endpoints prontos para consumo do Vue.js em `front.md`
- **TYPEHINTING**: Use type hints em tudo (PHP 8.3)
- **ENUMS**: Use PHP enums nativos
- **TESTES COMPLETOS**: Cobertura mínima de 80%
- **DOCKER READY**: Dockerfile multi-stage funcional
- **WINDOWS COMPATIBLE**: Funciona perfeitamente em Windows + WSL 2
- **VSCODE READY**: Configurações do VSCode incluídas

**REFERÊNCIAS IMPORTANTES:**
- Leia `environment.md` para entender a estrutura Docker completa
- Siga `api.md` para especificação dos endpoints
- Integre com `front.md` para entender as necessidades do frontend

**COMECE AGORA e crie o sistema completo!**
