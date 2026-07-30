const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const autenticar = require('../middleware/autenticar');

// POST /api/contato - qualquer visitante do site pode enviar (pública)
router.post('/', async (req, res) => {
  const { nome, telefone, email, mensagem } = req.body;
  if (!nome || !mensagem) {
    return res.status(400).json({ erro: 'Nome e mensagem são obrigatórios' });
  }
  try {
    await pool.query(
      'INSERT INTO mensagens_contato (nome, telefone, email, mensagem) VALUES (?, ?, ?, ?)',
      [nome, telefone || '', email || '', mensagem]
    );
    res.status(201).json({ mensagem: 'Mensagem enviada com sucesso! Entraremos em contato em breve.' });
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao enviar mensagem', detalhes: error.message });
  }
});

// GET /api/contato - lista mensagens recebidas (só admin logado)
router.get('/', autenticar, async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM mensagens_contato ORDER BY criado_em DESC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao buscar mensagens', detalhes: error.message });
  }
});

// PUT /api/contato/:id/lida - marca mensagem como lida (admin)
router.put('/:id/lida', autenticar, async (req, res) => {
  try {
    await pool.query('UPDATE mensagens_contato SET lida = TRUE WHERE id = ?', [req.params.id]);
    res.json({ mensagem: 'Mensagem marcada como lida' });
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao atualizar mensagem', detalhes: error.message });
  }
});

module.exports = router;
