# PROMPT - FRONTEND VUE.JS - SISTEMA DE VIDEO LOCADORA

## CONTEXTO
Você é um desenvolvedor Vue.js SENIOR com mais de 10 anos de experiência. Você domina profundamente todas as boas práticas, padrões de projeto, arquitetura limpa, otimização de performance, acessibilidade e segurança no desenvolvimento frontend moderno.

## OBJETIVO
Criar o FRONTEND completo de um sistema de video locadora usando **Vue.js 3** (versão mais recente) com **Composition API**, **TypeScript**, **Vite**, **Pinia**, **Vue Router** e **Tailwind CSS**.

## REQUISITOS TÉCNICOS

### Stack Obrigatória (Versões Mais Recentes)
- **Vue.js 3** (Composition API + Script Setup)
- **TypeScript** (strict mode)
- **Vite** (build tool)
- **Pinia** (state management)
- **Vue Router 4** (navegação)
- **Axios** (HTTP client)
- **Tailwind CSS 4** (estilização)
- **VeeValidate + Zod** (validação de formulários)
- **Vue Query / TanStack Query** (gerenciamento de cache e requisições)
- **Headless UI** ou **Radix Vue** (componentes acessíveis)
- **Vitest + Vue Test Utils** (testes)
- **ESLint + Prettier** (linting e formatação)

### Arquitetura e Estrutura de Pastas
```
src/
├── assets/          # Imagens, fontes, ícones
├── components/      # Componentes reutilizáveis
│   ├── common/      # Componentes genéricos (Button, Input, Modal, etc)
│   ├── layout/      # Layout components (Header, Footer, Sidebar)
│   └── features/    # Componentes específicos de features
├── composables/     # Composables reutilizáveis (useAuth, useApi, etc)
├── config/          # Configurações e constantes
├── layouts/         # Layouts de página
├── pages/           # Páginas/Views da aplicação
├── router/          # Configuração de rotas
├── services/        # Serviços de API e lógica de negócio
├── stores/          # Pinia stores
├── types/           # TypeScript types e interfaces
├── utils/           # Funções utilitárias
└── __tests__/       # Testes unitários e de integração
```

## FUNCIONALIDADES PRINCIPAIS

### 1. AUTENTICAÇÃO E AUTORIZAÇÃO
- Login com email/senha
- Registro de novos usuários
- Recuperação de senha
- Perfil de usuário (Cliente, Funcionário, Administrador)
- Logout
- Refresh token automático
- Guards de rota por permissão
- Interceptors para adicionar Bearer token automaticamente

### 2. GESTÃO DE FILMES
- Listagem de filmes com paginação, busca e filtros avançados
- Visualização detalhada de filme (sinopse, capa, gênero, diretor, ano, classificação, disponibilidade)
- Catálogo organizado por categorias/gêneros
- Sistema de avaliação e comentários
- Filmes em destaque e lançamentos

### 3. SISTEMA DE LOCAÇÃO
- Adicionar filmes ao carrinho de locação
- Visualizar carrinho com resumo de valores e prazos
- Finalizar locação com escolha de período (1, 3, 7 dias)
- Histórico de locações do usuário
- Status de cada locação (ativa, atrasada, devolvida)
- Notificações de devolução próxima/atrasada

### 4. ÁREA ADMINISTRATIVA (Funcionários/Admin)
- Dashboard com métricas (locações ativas, atrasadas, faturamento)
- CRUD completo de filmes (título, sinopse, gênero, ano, diretor, capa, estoque, valor diário)
- CRUD de clientes
- Gerenciamento de locações (registrar devolução, calcular multas)
- Relatórios e gráficos (filmes mais alugados, clientes, receita)

### 5. INTERFACE DE USUÁRIO
- Design responsivo (mobile-first)
- Dark mode / Light mode
- Feedback visual para ações (loading, success, error)
- Notificações toast
- Skeleton loaders
- Infinite scroll ou paginação otimizada
- Breadcrumbs e navegação intuitiva

## BOAS PRÁTICAS OBRIGATÓRIAS

### 1. Código Limpo e Manutenível
- Componentes pequenos e focados (Single Responsibility)
- Nomes descritivos e semânticos
- Composition API com script setup
- TypeScript com tipagem forte (evitar `any`)
- Comentários apenas quando necessário (código auto-explicativo)

### 2. Performance
- Lazy loading de rotas e componentes
- Virtualização de listas longas
- Debounce em buscas
- Memoização com `computed` e `useMemo`
- Otimização de imagens (lazy loading, WebP)
- Code splitting automático

### 3. Segurança
- Sanitização de inputs do usuário
- Proteção contra XSS
- Validação no frontend E backend
- Token armazenado em httpOnly cookie (ou localStorage com cuidado)
- HTTPS obrigatório
- Content Security Policy

### 4. Acessibilidade (WCAG 2.1 AA)
- Semântica HTML correta
- ARIA labels e roles
- Navegação por teclado
- Contraste adequado
- Screen reader friendly

### 5. State Management
- Pinia stores modulares por domínio
- Actions assíncronas com tratamento de erro
- Getters para dados derivados
- Persistência de estado quando necessário

### 6. Tratamento de Erros
- Try/catch em todas as chamadas de API
- Mensagens de erro amigáveis ao usuário
- Logging de erros (Sentry ou similar)
- Fallback UI para erros

### 7. Testes
- Testes unitários de componentes críticos
- Testes de integração de fluxos principais
- Mocking de API com MSW
- Cobertura mínima de 70%

## INTEGRAÇÃO COM API

### Configuração Base
```typescript
// src/services/api.ts
- Base URL configurável via env (.env.local)
- Interceptor para adicionar Bearer token
- Interceptor para refresh token automático
- Tratamento global de erros 401, 403, 500
- Timeout configurável
```

### Endpoints Principais
```
POST /api/auth/login
POST /api/auth/register
POST /api/auth/logout
POST /api/auth/refresh
GET  /api/auth/me

GET    /api/movies (com query params: page, search, genre, sort)
GET    /api/movies/:id
POST   /api/movies (admin)
PUT    /api/movies/:id (admin)
DELETE /api/movies/:id (admin)

GET    /api/rentals (minhas locações)
POST   /api/rentals (criar locação)
PUT    /api/rentals/:id/return (devolver)
GET    /api/rentals/active
GET    /api/rentals/history

GET    /api/admin/dashboard
GET    /api/admin/reports
```

## DECISÕES TÉCNICAS AUTOMÁTICAS QUE VOCÊ DEVE TOMAR

1. **Estrutura de componentes**: Decidir quais componentes criar e como organizá-los
2. **Roteamento**: Definir todas as rotas, guards e meta tags
3. **Validação**: Implementar schemas Zod para todos os formulários
4. **Estilização**: Criar design system consistente com Tailwind
5. **Responsividade**: Breakpoints e layout para mobile, tablet, desktop
6. **Loading states**: Estratégias de loading (skeleton, spinner, progress)
7. **Error boundaries**: Tratamento de erros em diferentes níveis
8. **Cache strategy**: Configuração do Vue Query para cache inteligente
9. **Otimizações**: Bundle size, tree shaking, lazy loading
10. **Convenções**: Naming conventions, file organization, commit patterns

## ENTREGÁVEIS

1. Estrutura completa do projeto Vue.js
2. Todos os componentes necessários
3. Stores Pinia configuradas
4. Rotas e guards implementadas
5. Serviços de API com tipagem
6. Formulários com validação
7. Temas (dark/light mode)
8. Testes principais
9. Documentação de setup e uso
10. README com instruções de instalação e execução

## INSTRUÇÕES FINAIS

- **CRIE TODO O CÓDIGO**: Não sugira, IMPLEMENTE tudo do zero
- **SEJA OPINATIVO**: Tome decisões técnicas baseadas em sua experiência
- **USE AS VERSÕES MAIS RECENTES**: De todas as bibliotecas
- **SIGA TODAS AS BOAS PRÁTICAS**: Sem exceções
- **CÓDIGO PRODUCTION-READY**: Pronto para deploy
- **COMPLEMENTE COM API**: O sistema deve funcionar perfeitamente com a API Laravel descrita em `api.md`
- **TYPESCRIPT RIGOROSO**: Tipagem forte em todo o código
- **COMPONENTES REUTILIZÁVEIS**: DRY principle
- **PERFORMANCE FIRST**: Otimize desde o início

**COMECE AGORA e crie o sistema completo!**
