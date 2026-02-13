# Financy Backend

API GraphQL para gerenciamento de finanças com autenticação JWT.

## Tecnologias

- TypeScript
- GraphQL (Apollo Server)
- Prisma ORM
- SQLite
- JSON Web Token (JWT)
- Bcrypt

## Scripts

- `npm run dev` - Executa o servidor em modo desenvolvimento com watch
- `npm run build` - Compila o TypeScript para JavaScript
- `npm start` - Executar servidor compilado
- `npm run prisma:migrate` - Cria/atualiza migrações do banco de dados
- `npm run prisma:studio` - Abre o Prisma Studio para gerenciar dados

## Funcionalidades

- [X] O usuário pode criar uma conta e fazer login
- [X] O usuário pode ver e gerenciar apenas as transações e categorias criadas por ele
- [X] Deve ser possível criar uma transação
- [X] Deve ser possível deletar uma transação
- [X] Deve ser possível editar uma transação
- [X] Deve ser possível listar todas as transações
- [X] Deve ser possível criar uma categoria
- [X] Deve ser possível deletar uma categoria
- [X] Deve ser possível editar uma categoria
- [X] Deve ser possível listar todas as categorias
