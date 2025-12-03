# Atlas Core - Enterprise Architecture POC

Este repositório contém uma Prova de Conceito (PoC) desenvolvida para demonstrar a implementação de uma arquitetura escalável, modular e resiliente, utilizando **NestJS** (Backend) e **Next.js** (Frontend), focada em boas práticas de Engenharia de Software.

## 🏛 Arquitetura e Decisões Técnicas

O projeto segue estritamente os princípios de **Clean Architecture** e **Hexagonal Architecture (Ports and Adapters)** para garantir desacoplamento e testabilidade.

### Backend (NestJS)
O core da aplicação é isolado de frameworks e bibliotecas externas.
- **Domain Layer:** Entidades puras e Interfaces de Repositório (DIP - SOLID).
- **Application Layer:** UseCases (Regras de Negócio) e DTOs (Validação).
- **Infrastructure Layer:** Implementações concretas (Prisma/Postgres, RabbitMQ, Controllers).
- **Design Patterns:** Dependency Injection, Repository Pattern, Adapter Pattern.

### Frontend (Next.js)
Construído com foco em performance e experiência do desenvolvedor.
- **Stack:** Next.js 14 (App Router), TypeScript.
- **UI:** Shadcn/ui + TailwindCSS para acessibilidade e design system consistente.
- **Formulários:** React Hook Form + Zod para validação robusta (Client-side) espelhando as regras do Backend.
- **Feedback:** Notificações via Sonner (Toasts) para feedback visual de sucesso/erro.

### Fluxo de Dados (Assincronismo)
Para garantir alta performance no cadastro, utilizamos processamento assíncrono:
1. **API:** Recebe requisição -> Valida (DTO) -> Salva no Postgres.
2. **Mensageria:** Publica evento `UserCreated` no **RabbitMQ** (Fire and forget).
3. **Worker:** Consumidor dedicado processa o envio de email (simulado) sem bloquear a thread principal.

---

## 🛠 Tech Stack

- **Backend:** Node.js, NestJS, TypeScript, Prisma ORM.
- **Frontend:** React, Next.js, Shadcn/ui, Zod.
- **Banco de Dados:** PostgreSQL 15.
- **Mensageria:** RabbitMQ 3 (Management Plugin ativado).
- **Infraestrutura:** Docker & Docker Compose.

---

## 🚀 Como Rodar o Projeto

### Pré-requisitos
- Node.js (v18+)
- Docker & Docker Desktop

### 1. Infraestrutura (Banco + Fila)
Na raiz do projeto `backend-poc`:

```bash
# Subir Postgres e RabbitMQ
docker-compose up -d
````

### 2\. Backend (API)

Em um terminal, dentro da pasta `backend-poc`:

```bash
# Instalar dependências
npm install

# Configurar variáveis de ambiente e gerar Prisma Client
npx prisma init
npx prisma generate
npx prisma migrate dev --name init

# Rodar a aplicação
npm run start:dev
```

*A API estará rodando em: `http://localhost:3000`*
*Painel RabbitMQ: `http://localhost:15672` (guest/guest)*
*Prisma Studio: `npx prisma studio`*

### 3\. Frontend (Web)

Em outro terminal, dentro da pasta `frontend-poc`:

```bash
# Instalar dependências
npm install

# Rodar a aplicação
npm run dev
```

*Acesse a aplicação em: `http://localhost:3001`*

-----

## 📂 Estrutura de Pastas (Backend)

A organização reflete a separação de responsabilidades:

```text
src/
├── modules/
│   └── users/
│       ├── domain/         # Entidades e Contratos (Interfaces)
│       ├── application/    # UseCases (Lógica Pura)
│       ├── infra/          # Implementações (Prisma, RabbitMQ)
│       └── presentation/   # Controllers HTTP
├── infra/
│   └── database/           # Configuração global do Prisma
└── main.ts
```

-----

## 🔮 Próximos Passos (Roadmap)

Dada a natureza de POC (Time-boxed), algumas melhorias seriam aplicadas em um cenário de produção real:

  - [ ] **Observabilidade:** Instrumentação com OpenTelemetry e envio de logs para Datadog/ELK.
  - [ ] **Testes:** Cobertura de testes unitários (Vitest) nos UseCases e E2E (Playwright) nos fluxos críticos.
  - [ ] **CI/CD:** Pipeline de GitHub Actions para lint, build e deploy no Google Cloud Run.
  - [ ] **Segurança:** Implementação de Auth (JWT/OAuth2) e Rate Limiting no NestJS.
  - [ ] **Resiliência:** Implementação de Dead Letter Queues (DLQ) no RabbitMQ para mensagens falhadas.

-----

**Desenvolvido por _Kaio César Ribeiro da Silva_ como Prova de Conceito Técnica.**