// server.js
// Ponto de entrada da aplicação: configura o Express e registra as rotas

require('dotenv').config();
const express = require('express');
const cors = require('cors');

const chamadoRoutes = require('./routes/chamadoRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rota raiz apenas para checagem rápida de que a API está no ar
app.get('/', (req, res) => {
  res.json({ mensagem: 'API de Gerenciamento de Chamados Técnicos está no ar 🚀' });
});

// Registro das rotas de chamados sob o prefixo /chamados
app.use('/chamados', chamadoRoutes);

// Tratamento de rota não encontrada
app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada.' });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
