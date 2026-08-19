// controllers/chamadoController.js
// Contém a lógica de negócio de cada rota (CRUD de chamados)

const db = require('../database/db');

// Campos de prioridade aceitos
const PRIORIDADES_VALIDAS = ['Baixa', 'Média', 'Alta'];

// Função auxiliar de validação dos dados recebidos
function validarChamado(body) {
  const { titulo, descricao, setor_solicitante, prioridade } = body;
  const erros = [];

  if (!titulo || titulo.trim() === '') erros.push('O campo "titulo" é obrigatório.');
  if (!descricao || descricao.trim() === '') erros.push('O campo "descricao" é obrigatório.');
  if (!setor_solicitante || setor_solicitante.trim() === '') erros.push('O campo "setor_solicitante" é obrigatório.');
  if (prioridade && !PRIORIDADES_VALIDAS.includes(prioridade)) {
    erros.push(`O campo "prioridade" deve ser um dos seguintes valores: ${PRIORIDADES_VALIDAS.join(', ')}.`);
  }

  return erros;
}

// GET /chamados -> Lista todos os chamados
exports.listarChamados = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM chamados ORDER BY id DESC');
    return res.status(200).json(rows);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ erro: 'Erro ao buscar chamados.' });
  }
};

// GET /chamados/:id -> Busca um chamado específico
exports.buscarChamadoPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query('SELECT * FROM chamados WHERE id = ?', [id]);

    if (rows.length === 0) {
      return res.status(404).json({ erro: 'Chamado não encontrado.' });
    }

    return res.status(200).json(rows[0]);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ erro: 'Erro ao buscar chamado.' });
  }
};

// POST /chamados -> Cria um novo chamado
exports.criarChamado = async (req, res) => {
  try {
    const erros = validarChamado(req.body);
    if (erros.length > 0) {
      return res.status(400).json({ erros });
    }

    const { titulo, descricao, setor_solicitante, prioridade } = req.body;
    // Nesta primeira etapa, todo chamado novo nasce como "Aberto"
    const status = 'Aberto';

    const [resultado] = await db.query(
      `INSERT INTO chamados (titulo, descricao, setor_solicitante, prioridade, status)
       VALUES (?, ?, ?, ?, ?)`,
      [titulo, descricao, setor_solicitante, prioridade || 'Baixa', status]
    );

    const [novoChamado] = await db.query('SELECT * FROM chamados WHERE id = ?', [resultado.insertId]);

    return res.status(201).json(novoChamado[0]);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ erro: 'Erro ao criar chamado.' });
  }
};

// PUT /chamados/:id -> Atualiza um chamado existente
exports.atualizarChamado = async (req, res) => {
  try {
    const { id } = req.params;
    const [existente] = await db.query('SELECT * FROM chamados WHERE id = ?', [id]);

    if (existente.length === 0) {
      return res.status(404).json({ erro: 'Chamado não encontrado.' });
    }

    const erros = validarChamado(req.body);
    if (erros.length > 0) {
      return res.status(400).json({ erros });
    }

    const { titulo, descricao, setor_solicitante, prioridade, status } = req.body;

    await db.query(
      `UPDATE chamados
       SET titulo = ?, descricao = ?, setor_solicitante = ?, prioridade = ?, status = ?
       WHERE id = ?`,
      [
        titulo,
        descricao,
        setor_solicitante,
        prioridade || existente[0].prioridade,
        status || existente[0].status,
        id
      ]
    );

    const [atualizado] = await db.query('SELECT * FROM chamados WHERE id = ?', [id]);
    return res.status(200).json(atualizado[0]);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ erro: 'Erro ao atualizar chamado.' });
  }
};

// DELETE /chamados/:id -> Remove um chamado
exports.excluirChamado = async (req, res) => {
  try {
    const { id } = req.params;
    const [existente] = await db.query('SELECT * FROM chamados WHERE id = ?', [id]);

    if (existente.length === 0) {
      return res.status(404).json({ erro: 'Chamado não encontrado.' });
    }

    await db.query('DELETE FROM chamados WHERE id = ?', [id]);
    return res.status(200).json({ mensagem: `Chamado #${id} excluído com sucesso.` });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ erro: 'Erro ao excluir chamado.' });
  }
};
