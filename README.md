# 🛍️ API de Produtos Simples (Node.js & Express)

Esta é uma API REST simples desenvolvida em Node.js e Express para gerenciamento de produtos. Os dados são persistidos em memória (dentro de um array) e não em um banco de dados.

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Descrição |
| :--- | :--- |
| **Node.js** | Ambiente de execução JavaScript no lado do servidor. |
| **Express** | Framework web rápido e minimalista para Node.js. |
| **Nodemon** | Ferramenta que monitora alterações e reinicia automaticamente o servidor durante o desenvolvimento. |
| **Crypto** | Módulo nativo do Node.js utilizado para geração de IDs únicos (UUIDs) para os produtos. |
| **File System (fs)** | Módulo nativo do Node.js (se usado para persistência básica em arquivo). |
| **JavaScript Puro** | Linguagem principal utilizada na construção da aplicação. |

## 🚀 Como Executar

A aplicação está configurada para rodar na porta 8080.

- **Instalação de Dependências:**

```Bash
npm install
# ou
yarn install
```
- **Inicializar o Servidor:**

```Bash
npm run dev  # ou o script que você usa com nodemon
```

O servidor estará acessível em: **http://localhost:8080**.

## 🗺️ Rotas da API

A base da URL para todas as rotas é **http://localhost:8080**.

**1. Obter Todos os Produtos**
Retorna a lista completa de todos os produtos atualmente em memória.

| Método | Endpoint | Descrição |
| :--- | :--- |
|  GET | **/products** | Lista todos os produtos disponíveis.|

**Exemplo de Resposta (200 OK):**

```JSON
[
  {
    "id": "e4f5g6h7-...",
    "name": "Smartphone Modelo X",
    "price": 1200.50
  },
  {
    "id": "a1b2c3d4-...",
    "name": "Mouse Sem Fio",
    "price": 45.99
  }
]
```

**2. Criar Novo Produto**

Adiciona um novo produto ao array. O ID é gerado automaticamente pelo servidor (usando **crypto**).

| Método | Endpoint | Descrição |
| :--- | :--- |
| POST | **/products** | Cria um novo produto. |

**Corpo da Requisição (Body) - JSON:**

```JSON
{
  "name": "Teclado Mecânico",
  "price": 89.90,
}
```

**Exemplo de Resposta (201 Created):**

```JSON
{
  "id": "f9j0k1l2-...",
  "name": "Teclado Mecânico",
  "price": 89.90,
}
```


**3. Obter Produto por ID**

Retorna um produto específico com base no seu **id** único.

| Método | Endpoint | Descrição |
| :--- | :--- |
| GET | **/products/:id** | Retorna o produto correspondente ao ID. |

**Exemplo de Resposta (200 OK) com ID e4f5g6h7-...:**

```JSON
{
  "id": "e4f5g6h7-...",
  "nAME": "Smartphone Modelo X",
  "prICE": 1200.50
}
```

**Resposta de Erro (404 Not Found):**

```JSON
{
  "mensagem": "Produto não encontrado."
}
```

**4. Atualizar Produto**

Atualiza todas ou algumas propriedades de um produto existente, identificado pelo seu **id**.

| Método | Endpoint | Descrição |
| :--- | :--- |
| PUT | **/products/:id** | Atualiza completamente o produto com o ID fornecido. |

**Corpo da Requisição (Body) - JSON:**

```JSON
{
  "name": "Smartphone Modelo X Pro (Atualizado)",
  "price": 1350.00
}
```

**Exemplo de Resposta (200 OK):**

```JSON
{
  "message": "Produto atualizado com sucesso.",
}
```

**5. Deletar Produto**

Remove um produto do array de dados com base no seu **id**.

| Método | Endpoint | Descrição |
| :--- | :--- |
| DELETE | **/products/:id** | Remove o produto correspondente ao ID. |

**Exemplo de Resposta (204 No Content) ou (200 OK):**

```JSON
{
  "mensagem": "Produto excluído com sucesso."
}
```