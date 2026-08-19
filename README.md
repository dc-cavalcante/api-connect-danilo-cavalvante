# API RESTful - Gerenciamento de Usuários

##  Objetivo da API e Visão Geral
Este repositório contém a implementação de uma API RESTful desenvolvida no ecossistema Node.js. O projeto atua como um Produto Mínimo Viável (MVP) focado na gestão de entidades de usuários, fornecendo suporte integral às operações de CRUD (Create, Read, Update, Delete). O objetivo arquitetural é demonstrar o domínio sobre roteamento HTTP, tratamento de requisições assíncronas e estruturação modular.

# API REST - MVP Startup

**Link do Repositório:** https://github.com/dc-cavalcante/api-connect-danilo-cavalvante

---

##  Objetivo da API

A API REST é uma solução desenvolvida como o Produto Mínimo Viável (MVP) para gerenciamento de usuários de uma startup. O projeto aplica o princípio de Separação de Responsabilidades (SoC), utilizando uma arquitetura modularizada em camadas (routes, controllers e models) e simulação de persistência de dados em memória.

---

##  Tecnologias Utilizadas

- **Node.js**: Ambiente de execução do JavaScript no servidor.
- **Express.js**: Framework web para gerenciamento de rotas e middlewares.
- **UUID (v4)**: Biblioteca para geração de IDs únicos.
- **CORS**: Middleware para liberação de requisições de origens cruzadas.
- **Dotenv**: Gerenciamento de variáveis de ambiente.

---

## 📁 Estrutura de Arquivos do Projeto

```text
api-rest/
├── src/
│   ├── controllers/
│   │   └── userController.js   # Regras de negócio, validações e respostas HTTP
│   ├── models/
│   │   └── userModel.js        # Simulação da persistência e operações de dados
│   ├── routes/
│   │   └── userRoutes.js       # Mapeamento dos endpoints RESTful
│   └── server.js               # Ponto de entrada e inicialização
├── .gitignore
├── package.json
└── README.md
```

---

##  Passo a Passo para Execução Local

### Pré-requisitos
- **Node.js** (versão 18 ou superior)
- **Git** instalado no sistema

### Instruções de Instalação

1. **Clonar o repositório:**
   git clone https://github.com/dc-cavalcante/api-connect-danilo-cavalvante.git

2. **Acessar a pasta do projeto:**
   cd api-rest

3. **Instalar as dependências:**
   npm install

4. **Iniciar o servidor:**
   npm run dev

   *(O servidor rodará em: http://localhost:3000)*

---

## 📌 Mapeamento dos Endpoints RESTful

URL Base: http://localhost:3000/api

- **POST /users**: Cadastra um novo usuário no sistema (Status 201 Created / 400 Bad Request)
- **GET /users**: Retorna a listagem geral de usuários (Status 200 OK)
- **GET /users/:id**: Retorna os detalhes de um único usuário pelo ID (Status 200 OK / 404 Not Found)
- **PUT /users/:id**: Atualiza os dados de um usuário pelo ID (Status 200 OK / 400 Bad Request / 404 Not Found)
- **DELETE /users/:id**: Remove um usuário do sistema pelo ID (Status 200 OK / 404 Not Found)

---

## Exemplos Estruturados de Uso dos Endpoints

### 1. Cadastro de Usuário (POST /api/users)
Exemplo de entrada:
{"nome": "Lucas Santos", "email": "lucas.santos@email.com"}

Resposta de Sucesso (201 Created):
{"sucesso": true, "mensagem": "Usuário cadastrado com sucesso!", "dados": {"id": "c3a9f1b2-8e34-4f1a-9a2b-123456789abc", "nome": "Lucas Santos", "email": "lucas.santos@email.com"}}

### 2. Listagem Geral (GET /api/users)
Resposta de Sucesso (200 OK):
{"sucesso": true, "total": 1, "dados": [{"id": "c3a9f1b2-8e34-4f1a-9a2b-123456789abc", "nome": "Lucas Santos", "email": "lucas.santos@email.com"}]}

### 3. Busca por ID Inexistente (GET /api/users/:id)
Resposta de Erro (404 Not Found):
{"sucesso": false, "mensagem": "Usuário com o ID 'id-invalido-123' não foi encontrado.", "erro": "NOT_FOUND"}

### 4. Atualização de Registro (PUT /api/users/:id)
Exemplo de entrada:
{"nome": "Lucas Santos Silva"}

Resposta de Sucesso (200 OK):
{"sucesso": true, "mensagem": "Usuário atualizado com sucesso!", "dados": {"id": "c3a9f1b2-8e34-4f1a-9a2b-123456789abc", "nome": "Lucas Santos Silva", "email": "lucas.santos@email.com"}}

### 5. Remoção de Usuário (DELETE /api/users/:id)
Resposta de Sucesso (200 OK):
{"sucesso": true, "mensagem": "Usuário com ID 'c3a9f1b2-8e34-4f1a-9a2b-123456789abc' foi removido com sucesso."}
