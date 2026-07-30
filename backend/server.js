const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const residentesRoutes = require('./routes/residentes');
const atividadesRoutes = require('./routes/atividades');
const contatoRoutes = require('./routes/contato');

const app = express();
const PORT = process.env.PORT || 5002;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ mensagem: 'API do Nosso Lar rodando com sucesso!' });
});

app.use('/api/auth', authRoutes);
app.use('/api/residentes', residentesRoutes);
app.use('/api/atividades', atividadesRoutes);
app.use('/api/contato', contatoRoutes);

app.listen(PORT, () => {
  console.log(`🏡 Servidor rodando em http://localhost:${PORT}`);
});
