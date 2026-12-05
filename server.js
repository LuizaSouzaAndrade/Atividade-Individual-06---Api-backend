require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const livrosRoutes = require('./src/routes/livros');
const { naoEncontrada, tratarErros } = require('./src/middlewares/erros');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/biblioteca';

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ api: 'Minha Biblioteca', status: 'ok' }));
app.use('/livros', livrosRoutes);

app.use(naoEncontrada);
app.use(tratarErros);

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB conectado');
    // 0.0.0.0 permite que o celular (mesma rede Wi-Fi) acesse a API
    app.listen(PORT, '0.0.0.0', () => console.log(`API rodando na porta ${PORT}`));
  })
  .catch((err) => {
    console.error('Erro ao conectar no MongoDB:', err.message);
    process.exit(1);
  });
