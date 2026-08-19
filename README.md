# API RESTful - Gerenciamento de Usuários

##  Objetivo da API e Visão Geral
Este repositório contém a implementação de uma API RESTful desenvolvida no ecossistema Node.js. O projeto atua como um Produto Mínimo Viável (MVP) focado na gestão de entidades de usuários, fornecendo suporte integral às operações de CRUD (Create, Read, Update, Delete). O objetivo arquitetural é demonstrar o domínio sobre roteamento HTTP, tratamento de requisições assíncronas e estruturação modular.

## Tecnologias Utilizadas
O sistema foi desenhado aplicando o princípio de Separação de Responsabilidades (SoC) com as seguintes ferramentas:
* **Node.js**: Ambiente de execução JavaScript server-side.
* **Express**: Framework web minimalista para gerenciamento de rotas.
* **CORS**: Middleware para controle de segurança e compartilhamento de recursos.
* **Nodemon**: Utilitário para reinicialização automática do servidor.

##  Passo a Passo para Execução Local
Para executar este projeto localmente na sua máquina, siga as instruções abaixo em seu terminal:

1. Realize o clone do repositório:
   `git clone https://github.com/CarolineOliveiraSilva/api-connect-Caroline-Oliveira.git`
2. Acesse o diretório da aplicação:
   `cd api-connect-Caroline-Oliveira`
3. Instale as dependências estruturais:
   `npm install`
4. Inicialize o servidor no ambiente de desenvolvimento:
   `npm run start`

A API estará escutando e disponível para receber requisições na URL `http://localhost:3000`.

---

## Listagem Estruturada dos Exemplos de Endpoints
A comunicação com a API utiliza o formato JSON. A persistência dos dados neste MVP é realizada temporariamente em memória. Abaixo estão os exemplos de uso das rotas disponíveis:

* **1. Cadastro de Usuário**
  * **Rota:** `POST /users`
  * **Descrição:** Instancia e persiste um novo usuário na base.
  * **Exemplo de Envio (Corpo/JSON):** `{"nome": "Desenvolvedor", "email": "dev@email.com"}`
  * **Resposta de Sucesso:** `201 Created`

* **2. Listagem Geral de Usuários**
  * **Rota:** `GET /users`
  * **Descrição:** Retorna a coleção completa (array) de usuários cadastrados no sistema.
  * **Resposta de Sucesso:** `200 OK`

* **3. Busca de Usuário Específico**
  * **Rota:** `GET /users/:id`
  * **Descrição:** Retorna os detalhes de um único usuário baseado no parâmetro ID informado na URL.
  * **Resposta de Sucesso:** `200 OK`
  * **Resposta de Erro:** `404 Not Found` (Caso o usuário não exista).

* **4. Atualização de Dados**
  * **Rota:** `PUT /users/:id`
  * **Descrição:** Modifica os dados de um registro existente.
  * **Exemplo de Envio (Corpo/JSON):** `{"nome": "Desenvolvedor Atualizado"}`
  * **Resposta de Sucesso:** `200 OK`

* **5. Exclusão de Registro**
  * **Rota:** `DELETE /users/:id`
  * **Descrição:** Remove permanentemente o recurso da aplicação pelo ID.
  * **Resposta de Sucesso:** `200 OK`