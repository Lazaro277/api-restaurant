# API Restaurant

API REST desenvolvida para gerenciar operações básicas de um restaurante, incluindo produtos, mesas, sessões de atendimento e pedidos.

## Tecnologias

- **Node.js** e **TypeScript**
- **Express** — criação das rotas HTTP
- **Knex.js** — query builder e gerenciamento de migrations
- **SQLite** — banco de dados
- **Zod** — validação dos dados recebidos

## Funcionalidades

- Cadastro, listagem, atualização e remoção de produtos.
- Consulta das mesas cadastradas.
- Abertura e consulta de sessões de mesas, além do encerramento de sessões.
- Registro de pedidos vinculados a uma sessão e a um produto.
- Consulta dos pedidos de uma sessão e cálculo do total consumido.
- Validação de dados e tratamento centralizado de erros.

## Como executar

### Pré-requisitos

- Node.js instalado.
- npm instalado.

### Instalação

Clone o repositório e acesse a pasta do projeto:

```bash
git clone https://github.com/Lazaro277/api-restaurant.git
cd api-restaurant
```

Instale as dependências:

```bash
npm install
```

Execute as migrations para criar as tabelas do banco de dados:

```bash
npm run knex -- migrate:latest
```

Inicie a API em modo de desenvolvimento:

```bash
npm run dev
```

A aplicação ficará disponível em:

```text
http://localhost:3333
```

## Endpoints

Todos os endpoints utilizam o prefixo `http://localhost:3333`.

### Products

| Método | Rota | Descrição |
|---|---|---|
| GET | `/products` | Lista os produtos. |
| POST | `/products` | Cadastra um produto. |
| PUT | `/products/:id` | Atualiza um produto. |
| DELETE | `/products/:id` | Remove um produto. |

A listagem aceita o parâmetro opcional `name` para filtrar produtos pelo nome.

Exemplo de cadastro:

```json
{
  "name": "Hambúrguer artesanal",
  "price": 25.90
}
```

### Tables

| Método | Rota | Descrição |
|---|---|---|
| GET | `/tables` | Lista as mesas cadastradas. |

### Tables Sessions

| Método | Rota | Descrição |
|---|---|---|
| POST | `/tables-sessions` | Abre uma sessão para uma mesa. |
| GET | `/tables-sessions` | Lista as sessões. |
| PATCH | `/tables-sessions/:id` | Encerra uma sessão. |

Exemplo de abertura de sessão:

```json
{
  "table_id": 1
}
```

### Orders

| Método | Rota | Descrição |
|---|---|---|
| POST | `/orders` | Registra um pedido em uma sessão. |
| GET | `/orders/table-session/:table_session_id` | Lista os pedidos de uma sessão. |
| GET | `/orders/table-session/:table_session_id/total` | Retorna a quantidade de itens e o valor total da sessão. |

Exemplo de criação de pedido:

```json
{
  "table_session_id": 1,
  "product_id": 1,
  "quantity": 2
}
```

## Testes da API

O repositório contém o arquivo `requests_insomnia.yaml` com uma coleção de requisições para importar no **Insomnia** e testar os endpoints.

Configure a variável `BASE_URL` do ambiente de desenvolvimento como `http://localhost:3333`.

## Estrutura do projeto

```text
src/
├── controllers/       # Regras de processamento das requisições
├── database/
│   ├── migrations/    # Estrutura e evolução do banco de dados
│   └── seeds/         # Dados iniciais
├── middlewares/       # Tratamento centralizado de erros
├── routes/            # Definição das rotas da API
├── utils/             # Classes e utilitários compartilhados
└── server.ts          # Inicialização do servidor
```

## Autor

Desenvolvido por **Lázaro Messias**.

[Linkedin](https://www.linkedin.com/in/lazaro-messias)
