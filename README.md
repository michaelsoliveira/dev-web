# Node.js + Express + Prisma + TypeScript (estrutura inicial)

Estrutura básica com **services / routes / controllers** e `main.ts` na raiz de `src/`.

## Passo a passo

```bash
# 1) Crie e entre na pasta do projeto
mkdir node-express-prisma-starter
cd node-express-prisma-starter

# 2) Inicie o projeto e instale dependências
npm init -y
npm i express cors dotenv @prisma/client
npm i -D typescript tsx @types/node @types/express prisma

# 3) Crie tsconfig
npx tsc --init  # (ou copie o tsconfig deste starter)

# 4) Inicialize o Prisma
npx prisma init --datasource-provider sqlite

# 5) Edite prisma/schema.prisma com o model User (ver arquivo neste starter)

# 6) Rode a migração e gere o client
npx prisma migrate dev --name init
npm run prisma:generate

# 7) Scripts úteis (já presentes no package.json):
npm run dev         # Dev com tsx em hot-reload
npm run typecheck   # tsc em watch (sem emitir JS)
npm run build       # compila para dist/
npm start           # roda o build (dist/main.js)
npm run prisma:studio  # abre UI do Prisma

# 8) Durante o desenvolvimento
# Em um terminal:
npm run typecheck
# Em outro:
npm run dev
```

## Endpoints

- `GET /health` — checagem simples
- `GET /users` — lista usuários
- `GET /users/:id` — obtém um usuário
- `POST /users` — cria usuário `{ email, name?, password }`
- `PUT /users/:id` — atualiza usuário
- `DELETE /users/:id` — remove usuário

Veja o código em `src/`.
