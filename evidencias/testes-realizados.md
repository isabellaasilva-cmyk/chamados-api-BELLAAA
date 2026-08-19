# Evidências dos Testes Realizados na API

Testes executados via `curl` com o servidor Node.js + Express rodando na porta 3000,
integrado a um banco de dados MySQL (MariaDB) local, usando o banco `chamados_db`
criado pelo script `database/schema.sql`.

---

### 1) GET / — Verifica se a API está no ar
**Requisição:** `curl http://localhost:3000/`
**Resposta (200):**
```json
{"mensagem":"API de Gerenciamento de Chamados Técnicos está no ar 🚀"}
```

---

### 2) GET /chamados/1 — Busca um chamado existente por ID
**Requisição:** `curl http://localhost:3000/chamados/1`
**Resposta (200):**
```json
{"id":1,"titulo":"Impressora não funciona","descricao":"A impressora do setor financeiro não está imprimindo.","setor_solicitante":"Financeiro","prioridade":"Média","status":"Aberto","data_criacao":"2026-08-19T17:07:36.000Z"}
```

---

### 3) GET /chamados/999 — Chamado inexistente
**Requisição:** `curl http://localhost:3000/chamados/999`
**Resposta (404):**
```json
{"erro":"Chamado não encontrado."}
```

---

### 4) POST /chamados — Criação de chamado válido
**Requisição:**
```
curl -X POST http://localhost:3000/chamados \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Notebook não liga","descricao":"O notebook do setor de RH não liga mais.","setor_solicitante":"RH","prioridade":"Alta"}'
```
**Resposta (201 Created):**
```json
{"id":3,"titulo":"Notebook não liga","descricao":"O notebook do setor de RH não liga mais.","setor_solicitante":"RH","prioridade":"Alta","status":"Aberto","data_criacao":"2026-08-19T17:08:44.000Z"}
```
> O status é definido automaticamente como "Aberto", conforme exigido pela atividade.

---

### 5) POST /chamados — Validação de campos obrigatórios
**Requisição:** corpo enviado com `{"titulo":""}`
**Resposta (400 Bad Request):**
```json
{"erros":["O campo \"titulo\" é obrigatório.","O campo \"descricao\" é obrigatório.","O campo \"setor_solicitante\" é obrigatório."]}
```

---

### 6) PUT /chamados/1 — Atualização de chamado existente
**Requisição:**
```
curl -X PUT http://localhost:3000/chamados/1 \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Impressora não funciona","descricao":"Problema resolvido parcialmente, aguardando peça.","setor_solicitante":"Financeiro","prioridade":"Média","status":"Em andamento"}'
```
**Resposta (200 OK):**
```json
{"id":1,"titulo":"Impressora não funciona","descricao":"Problema resolvido parcialmente, aguardando peça.","setor_solicitante":"Financeiro","prioridade":"Média","status":"Em andamento","data_criacao":"2026-08-19T17:07:36.000Z"}
```

---

### 7) PUT /chamados/999 — Atualização de chamado inexistente
**Resposta (404 Not Found):**
```json
{"erro":"Chamado não encontrado."}
```

---

### 8) DELETE /chamados/2 — Exclusão de chamado existente
**Requisição:** `curl -X DELETE http://localhost:3000/chamados/2`
**Resposta (200 OK):**
```json
{"mensagem":"Chamado #2 excluído com sucesso."}
```

---

### 9) DELETE /chamados/2 (repetido) — Exclusão de chamado já removido
**Resposta (404 Not Found):**
```json
{"erro":"Chamado não encontrado."}
```

---

### 10) GET /chamados — Estado final da base após os testes
```json
[
  {"id":3,"titulo":"Notebook não liga","descricao":"O notebook do setor de RH não liga mais.","setor_solicitante":"RH","prioridade":"Alta","status":"Aberto","data_criacao":"2026-08-19T17:08:44.000Z"},
  {"id":1,"titulo":"Impressora não funciona","descricao":"Problema resolvido parcialmente, aguardando peça.","setor_solicitante":"Financeiro","prioridade":"Média","status":"Em andamento","data_criacao":"2026-08-19T17:07:36.000Z"}
]
```

## Conclusão
Todas as rotas (GET, POST, PUT, DELETE) foram testadas com sucesso, incluindo os
cenários de sucesso (200/201) e de erro (400/404), confirmando a integração completa
entre a API Node.js/Express e o banco de dados MySQL.
