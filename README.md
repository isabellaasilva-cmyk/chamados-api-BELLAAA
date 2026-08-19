# Chamados API

API REST para gerenciamento de chamados técnicos (problemas com computadores,
notebooks, impressoras e acesso a sistemas internos), desenvolvida com
**Node.js**, **Express** e **MySQL**.

## Objetivo do projeto

Oferecer um sistema simples e eficiente para que setores de uma empresa possam
abrir, consultar, atualizar e encerrar chamados de suporte técnico, centralizando
o registro dos problemas e agilizando o atendimento da equipe de TI.

## Descrição da aplicação

Esta é a **primeira entrega** do projeto da disciplina: apenas a API REST, sem
interface gráfica. O sistema permite o cadastro completo de um chamado (título,
descrição, setor solicitante e prioridade), além das operações de consulta,
atualização e exclusão. O front-end será desenvolvido na Atividade 02, consumindo
estes mesmos endpoints.

## Tecnologias utilizadas

- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [MySQL](https://www.mysql.com/) (via [mysql2](https://www.npmjs.com/package/mysql2))
- [dotenv](https://www.npmjs.com/package/dotenv)
- [cors](https://www.npmjs.com/package/cors)
- [nodemon](https://www.npmjs.com/package/nodemon) (ambiente de desenvolvimento)

## Estrutura das pastas

```
chamados-api/
│
├── controllers/
│   └── chamadoController.js   # Regras de negócio de cada rota (CRUD)
│
├── routes/
│   └── chamadoRoutes.js       # Definição dos endpoints /chamados
│
├── database/
│   ├── db.js                  # Conexão (pool) com o MySQL
│   └── schema.sql             # Script de criação do banco e tabela
│
├── evidencias/
│   └── testes-realizados.md   # Evidências dos testes das rotas
│
├── server.js                  # Ponto de entrada da aplicação (Express)
├── package.json
├── .env.example                # Modelo de variáveis de ambiente
├── .gitignore
└── README.md
```

## Modelo de dados — Chamado

| Campo              | Tipo                          | Observação                          |
|---------------------|-------------------------------|--------------------------------------|
| id                  | INT (auto increment)          | Gerado automaticamente               |
| titulo              | VARCHAR(150)                  | Obrigatório                          |
| descricao           | TEXT                          | Obrigatório                          |
| setor_solicitante   | VARCHAR(100)                  | Obrigatório                          |
| prioridade          | ENUM('Baixa','Média','Alta')  | Padrão: "Baixa"                      |
| status              | VARCHAR(50)                   | Sempre "Aberto" na criação (nesta etapa) |
| data_criacao        | DATETIME                      | Preenchido automaticamente           |

## Como instalar o projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) 18+ instalado
- [MySQL](https://dev.mysql.com/downloads/) (ou MariaDB) instalado e em execução

### 1. Clonar o repositório
```bash
git clone https://github.com/EQUIPE/chamados-api.git
cd chamados-api
```

### 2. Instalar as dependências
```bash
npm install
```

### 3. Criar o banco de dados
Rode o script `database/schema.sql` no seu MySQL:
```bash
mysql -u root -p < database/schema.sql
```
Isso cria o banco `chamados_db`, a tabela `chamados` e insere 2 registros de exemplo.

### 4. Configurar as variáveis de ambiente
Copie o arquivo `.env.example` para `.env` e preencha com os dados do seu MySQL:
```bash
cp .env.example .env
```
```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=chamados_db
PORT=3000
```

## Como executar a API

```bash
npm start
```
Ou, durante o desenvolvimento (reinicia automaticamente a cada alteração):
```bash
npm run dev
```

Se tudo estiver certo, o terminal mostrará:
```
✅ Conectado ao banco de dados MySQL com sucesso!
Servidor rodando em http://localhost:3000
```

## Regra de negócio autoral

Além das quatro operações básicas do CRUD, a equipe implementou duas regras de negócio próprias:

1. **Validação de campos obrigatórios.** Toda requisição de criação (`POST`) ou atualização (`PUT`) passa por uma função de validação (`validarChamado`, em `controllers/chamadoController.js`) que verifica se os campos `titulo`, `descricao` e `setor_solicitante` foram preenchidos, e se o valor enviado em `prioridade` é um dos valores aceitos (`Baixa`, `Média` ou `Alta`). Caso algum critério não seja atendido, a API retorna o código `400 Bad Request` com a lista de erros encontrados, impedindo que registros incompletos ou inválidos sejam salvos no banco.

2. **Status inicial controlado.** Todo chamado criado por meio do `POST /chamados` recebe automaticamente o status `"Aberto"`, independentemente do que for enviado no corpo da requisição. Isso garante que nenhum chamado seja cadastrado com um status inconsistente (por exemplo, já "Encerrado" sem nunca ter sido tratado), e centraliza a alteração de status apenas na rota de atualização (`PUT /chamados/:id`), simulando o fluxo real de abertura e acompanhamento de um chamado técnico.

## Endpoints disponíveis

Base URL: `http://localhost:3000`

| Método | Rota             | Descrição                              |
|--------|------------------|------------------------------------------|
| GET    | /chamados        | Lista todos os chamados                  |
| GET    | /chamados/:id    | Busca um chamado específico              |
| POST   | /chamados        | Cria um novo chamado (status "Aberto")   |
| PUT    | /chamados/:id    | Atualiza um chamado existente            |
| DELETE | /chamados/:id    | Remove um chamado                        |

### Exemplo de corpo para POST/PUT
```json
{
  "titulo": "Impressora não funciona",
  "descricao": "A impressora do setor financeiro não está imprimindo.",
  "setor_solicitante": "Financeiro",
  "prioridade": "Média"
}
```

### Exemplos com curl

```bash
# Listar todos os chamados
curl http://localhost:3000/chamados

# Buscar um chamado específico
curl http://localhost:3000/chamados/1

# Criar um novo chamado
curl -X POST http://localhost:3000/chamados \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Sem acesso à VPN","descricao":"Usuário não consegue conectar na VPN.","setor_solicitante":"TI","prioridade":"Alta"}'

# Atualizar um chamado
curl -X PUT http://localhost:3000/chamados/1 \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Impressora não funciona","descricao":"Peça trocada.","setor_solicitante":"Financeiro","prioridade":"Média","status":"Encerrado"}'

# Excluir um chamado
curl -X DELETE http://localhost:3000/chamados/1
```

Você também pode testar todas as rotas usando o **Postman** ou o **Insomnia**.
As evidências completas dos testes realizados estão em
[`evidencias/testes-realizados.md`](./evidencias/testes-realizados.md).

## Próximos passos (Atividade 02)

Esta API será consumida por uma interface web (HTML, CSS e JavaScript), permitindo
que os usuários criem, visualizem, atualizem e excluam chamados diretamente pelo
navegador.

## Integrantes da equipe

- Isabella Almeida

## Instituição de ensino

SENAI Candeias

## Professor orientador

Adalberto Santana
