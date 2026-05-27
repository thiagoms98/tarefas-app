# TaskFlow

Aplicacao web de gerenciamento de tarefas com login, cadastro e persistencia em banco usando Prisma + Postgres. Inclui toasts de feedback, rotas protegidas e layout responsivo.

## Funcionalidades

- Cadastro e login com email/senha
- Sessao via cookie seguro
- CRUD de tarefas (criar, editar, excluir)
- Pagina de perfil
- Feedbacks visuais com react-hot-toast

## Stack

- Next.js (App Router)
- Prisma + Postgres (Neon)
- React 19
- Tailwind CSS v4
- react-hot-toast

## Requisitos

- Node.js 18+ (recomendado)
- Banco Postgres

## Configuracao

Crie um arquivo `.env` na raiz do projeto com a connection string:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
```

## Banco de dados

Execute as migracoes e gere o Prisma Client:

```bash
npx prisma migrate dev --name init
```

## Rodar o projeto

```bash
npm run dev
```

Acesse `http://localhost:3000`.

## Build e producao

```bash
npm run build
npm start
```

## Rotas principais

- /login
- /register
- /tasks
- /tasks/[id]
- /profile

## Notas

- Variaveis de ambiente nao devem ser commitadas.
- O idioma padrao do app e pt-BR.
