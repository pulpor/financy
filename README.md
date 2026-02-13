# Financy - Desafio Fase 3

Aplicação full-stack de gerenciamento de finanças com autenticação, categorias e transações.

## Estrutura do Projeto

```
financy/
├── backend/       # API GraphQL
└── frontend/      # Aplicação React
```

## Setup Rápido

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run prisma:migrate
npm run dev
```
<!-- O servidor estará disponível em `http://localhost:4000/graphql` -->
 

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
## Tecnologias

### Backend
- TypeScript
- GraphQL (Apollo Server)
- Prisma ORM
- SQLite
- JWT (autenticação)

### Frontend
- React 18
- TypeScript
- Vite
- Apollo Client (GraphQL)
- Tailwind CSS
- React Hook Form + Zod

## Funcionalidades

- [x] Autenticação (Register/Login)
- [x] Gerenciamento de categorias (CRUD)
- [x] Gerenciamento de transações (CRUD)
- [x] Dashboard com saldo total
- [x] Isolamento de dados por usuário

## Referências

- [Backend Setup](./backend/README.md)
- [Frontend Setup](./frontend/README.md)

## Autor

Desenvolvido como desafio da Pós-Graduação Rocketseat.
