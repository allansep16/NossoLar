const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const autenticar = require('../middleware/autenticar');

// Todas as rotas de residentes exigem login (dados sensíveis de saúde)
router.use(autenticar);

router.get('/', async (req, res) => {
  try {
    const [residentes] = await pool.query('SELECT * FROM residentes ORDER BY nome');
    const [medicacoes] = await pool.query('SELECT * FROM medicacoes');

    const comMedicacoes = residentes.map((r) => ({
      ...r,
      medicacoes: medicacoes.filter((m) => m.residente_id === r.id)
    }));

    res.json(comMedicacoes);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao buscar residentes', detalhes: error.message });
  }
});

router.post('/', async (req, res) => {
  const { nome, idade, quarto, responsavel_nome, responsavel_telefone, data_entrada, observacoes_saude } = req.body;
  if (!nome || !idade) {
    return res.status(400).json({ erro: 'Nome e idade são obrigatórios' });
  }
  try {
    const [result] = await pool.query(
      `INSERT INTO residentes (nome, idade, quarto, responsavel_nome, responsavel_telefone, data_entrada, observacoes_saude)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [nome, idade, quarto || '', responsavel_nome || '', responsavel_telefone || '', data_entrada || null, observacoes_saude || '']
    );
    const [novo] = await pool.query('SELECT * FROM residentes WHERE id = ?', [result.insertId]);
    res.status(201).json({ ...novo[0], medicacoes: [] });
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao criar residente', detalhes: error.message });
  }
});

router.put('/:id', async (req, res) => {
  const { nome, idade, quarto, responsavel_nome, responsavel_telefone, data_entrada, observacoes_saude } = req.body;
  try {
    const [existe] = await pool.query('SELECT * FROM residentes WHERE id = ?', [req.params.id]);
    if (existe.length === 0) return res.status(404).json({ erro: 'Residente não encontrado' });

    await pool.query(
      `UPDATE residentes SET nome=?, idade=?, quarto=?, responsavel_nome=?, responsavel_telefone=?, data_entrada=?, observacoes_saude=?
       WHERE id=?`,
      [nome, idade, quarto, responsavel_nome, responsavel_telefone, data_entrada, observacoes_saude, req.params.id]
    );
    const [atualizado] = await pool.query('SELECT * FROM residentes WHERE id = ?', [req.params.id]);
    res.json(atualizado[0]);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao atualizar residente', detalhes: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const [existe] = await pool.query('SELECT * FROM residentes WHERE id = ?', [req.params.id]);
    if (existe.length === 0) return res.status(404).json({ erro: 'Residente não encontrado' });

    await pool.query('DELETE FROM residentes WHERE id = ?', [req.params.id]);
    res.json({ mensagem: 'Residente removido com sucesso' });
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao remover residente', detalhes: error.message });
  }
});

// Medicações (sub-recurso de residente)
router.post('/:id/medicacoes', async (req, res) => {
  const { nome_medicamento, dosagem, horario, observacoes } = req.body;
  if (!nome_medicamento || !horario) {
    return res.status(400).json({ erro: 'Nome do medicamento e horário são obrigatórios' });
  }
  try {
    const [result] = await pool.query(
      'INSERT INTO medicacoes (residente_id, nome_medicamento, dosagem, horario, observacoes) VALUES (?, ?, ?, ?, ?)',
      [req.params.id, nome_medicamento, dosagem || '', horario, observacoes || '']
    );
    const [nova] = await pool.query('SELECT * FROM medicacoes WHERE id = ?', [result.insertId]);
    res.status(201).json(nova[0]);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao adicionar medicação', detalhes: error.message });
  }
});

router.delete('/medicacoes/:medicacaoId', async (req, res) => {
  try {
    await pool.query('DELETE FROM medicacoes WHERE id = ?', [req.params.medicacaoId]);
    res.json({ mensagem: 'Medicação removida com sucesso' });
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao remover medicação', detalhes: error.message });
  }
});

module.exports = router;
