# API Restaurant

API REST para gerenciar pedidos das mesas de um restaurante.

## Tecnologias

- **Node.js** + **TypeScript**
- **Express** — framework HTTP
- **Knex** — query builder
- **SQLite** — banco de dados
- **Zod** — validação de dados
- **Nodemon** + **tsx** — hot reload em desenvolvimento

## Instalação

```bash
npm install
```

## Scripts

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor em modo desenvolvimento com hot reload |
| `npm run knex -- migrate:latest` | Executa as migrations |
| `npm run knex -- migrate:rollback` | Reverte a última migration |
| `npm run knex -- seed:run` | Popula o banco com dados iniciais |

## Configuração do banco

```bash
# Criar as tabelas
npm run knex -- migrate:latest

# Popular com dados iniciais
npm run knex -- seed:run
```

O servidor roda em `http://localhost:3333`.

## Endpoints

### Products

| Método | Rota | Descrição |
|---|---|---|
| GET | `/products` | Lista produtos (aceita `?name=` para filtrar) |
| POST | `/products` | Cria um produto |
| PUT | `/products/:id` | Atualiza um produto |

### Tables

| Método | Rota | Descrição |
|---|---|---|
| GET | `/tables` | Lista todas as mesas |

### Tables Sessions

| Método | Rota | Descrição |
|---|---|---|
| GET | `/tables-sessions` | Lista todas as sessões |
| POST | `/tables-sessions` | Abre uma sessão em uma mesa |
| PATCH | `/tables-sessions/:id` | Fecha uma sessão |

### Orders

| Método | Rota | Descrição |
|---|---|---|
| GET | `/orders/:table_session_id` | Lista pedidos de uma sessão |
| GET | `/orders/show/:table_session_id` | Retorna total e quantidade da sessão |
| POST | `/orders` | Cria um pedido |

## Estrutura do projeto

```
src/
├── controllers/        # Lógica de cada recurso
├── database/
│   ├── knex.ts         # Configuração do Knex
│   ├── migrations/     # Criação das tabelas
│   ├── seeds/          # Dados iniciais
│   └── types/          # Tipos dos repositórios
├── middlewares/        # Tratamento de erros
├── routes/             # Definição das rotas
├── utils/              # AppError
└── server.ts           # Entrada da aplicação
```
