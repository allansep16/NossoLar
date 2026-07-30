const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const autenticar = require('../middleware/autenticar');

router.use(autenticar);

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM atividades ORDER BY nome');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao buscar atividades', detalhes: error.message });
  }
});

router.post('/', async (req, res) => {
  const { nome, descricao, dias_semana, horario } = req.body;
  if (!nome || !dias_semana || !horario) {
    return res.status(400).json({ erro: 'Nome, dias da semana e horário são obrigatórios' });
  }
  try {
    const [result] = await pool.query(
      'INSERT INTO atividades (nome, descricao, dias_semana, horario) VALUES (?, ?, ?, ?)',
      [nome, descricao || '', dias_semana, horario]
    );
    const [nova] = await pool.query('SELECT * FROM atividades WHERE id = ?', [result.insertId]);
    res.status(201).json(nova[0]);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao criar atividade', detalhes: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM atividades WHERE id = ?', [req.params.id]);
    res.json({ mensagem: 'Atividade removida com sucesso' });
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao remover atividade', detalhes: error.message });
  }
});

module.exports = router;
