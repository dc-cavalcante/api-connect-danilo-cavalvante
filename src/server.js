const express = require('express');
const cors = require('cors');
require('dotenv').config();

const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rota raiz de teste
app.get('/', (req, res) => {
  return res.status(200).json({
    sucesso: true,
    mensagem: 'API Connect rodando com sucesso!'
  });
});

// Registro das rotas com o prefixo /api
app.use('/api', userRoutes);

// Inicialização do servidor
app.listen(PORT, () => {
  console.log(`[SERVIDOR]: Servidor rodando com sucesso na porta ${PORT}`);
  console.log(`[URL]: http://localhost:${PORT}`);
});