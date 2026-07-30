const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { usuario, senha } = req.body;

  if (usuario !== process.env.ADMIN_USER) {
    return res.status(401).json({ erro: 'Usuário ou senha inválidos' });
  }

  const senhaValida = await bcrypt.compare(senha || '', process.env.ADMIN_PASSWORD_HASH);
  if (!senhaValida) {
    return res.status(401).json({ erro: 'Usuário ou senha inválidos' });
  }

  const token = jwt.sign({ usuario }, process.env.JWT_SECRET, { expiresIn: '8h' });
  res.json({ token });
});

module.exports = router;
