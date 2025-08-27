# API REST de Transações Financeiras

Este projeto é uma API REST desenvolvida em Node.js com TypeScript, utilizando o framework Fastify e o banco de dados SQLite via Knex. O objetivo é gerenciar transações financeiras (crédito e débito), permitindo o controle de saldo e histórico de movimentações.

## Funcionalidades

-   Cadastro de transações (crédito e débito)
-   Listagem de transações
-   Visualização de uma transação específica
-   Resumo do saldo
-   Controle de sessão via cookies

## Rotas da API

### 1. Criar transação

-   **POST** `/transactions`
-   **Body:**
    ```json
    {
        "title": "Salário",
        "amount": 5000,
        "type": "credit" // ou "debit"
    }
    ```
-   **Resposta:** 201 Created

### 2. Listar transações

-   **GET** `/transactions`
-   **Resposta:**
    ```json
    [
    	{
    		"id": "uuid",
    		"title": "Salário",
    		"amount": 5000,
    		"type": "credit",
    		"created_at": "2025-08-27T13:00:00.000Z"
    	},
    	...
    ]
    ```

### 3. Visualizar transação por ID

-   **GET** `/transactions/:id`
-   **Resposta:**
    ```json
    {
        "id": "uuid",
        "title": "Salário",
        "amount": 5000,
        "type": "credit",
        "created_at": "2025-08-27T13:00:00.000Z"
    }
    ```

### 4. Resumo (saldo)

-   **GET** `/transactions/summary`
-   **Resposta:**
    ```json
    {
        "summary": 4500
    }
    ```

## Instalação e Uso

1. **Clone o repositório:**
    ```fish
    git clone <url-do-repo>
    cd 02-api-rest
    ```
2. **Instale as dependências:**
    ```fish
    npm install
    ```
3. **Configure as variáveis de ambiente:**
    - Crie um arquivo `.env` na raiz com:
        ```env
        DATABASE_URL="./db/app.db"
        ```
4. **Rode as migrations:**
    ```fish
    npx knex migrate:latest --knexfile knexfile.ts
    ```
5. **Inicie o servidor:**
    ```fish
    npm run dev
    ```
6. **Execute os testes:**
    ```fish
    npm test
    ```

## Testando as Rotas com REST Client

Você pode testar as rotas da API diretamente pelo VS Code usando a extensão [REST Client](https://marketplace.visualstudio.com/items?itemName=humao.rest-client). Abra o arquivo `requests.http` na raiz do projeto e clique em "Send Request" acima de cada requisição para executar e ver a resposta sem sair do editor.

## Estrutura do Projeto

```
├── src/
│   ├── app.ts
│   ├── server.ts
│   ├── database.ts
│   ├── routes/
│   │   └── transactions.ts
│   └── ...
├── db/
│   ├── app.db
│   ├── migrations/
│   └── ...
├── tests/
│   └── transactions.spec.ts
├── knexfile.ts
├── package.json
└── ...
```

## Tecnologias Utilizadas

-   Node.js
-   TypeScript
-   Fastify
-   Knex.js
-   SQLite
-   Vitest (testes)

## Licença

MIT

# RF

-   [x] O usuário deve poder criar uma nova transação;
-   [x] O usuário deve poder obter um resumo da sua conta;
-   [x] O usuário deve poder listar todas transações que já ocorreram;
-   [x] O usuário deve poder visualizar uma transação única;

# RN

-   [x] A transação pode ser do tipo crédito que somará ao valor total, ou débito subtrairá;
-   [x] Deve ser possível identificarmos o usuário entre as requisições;
-   [x] O usuário só pode visualizar transações o qual ele criou;
