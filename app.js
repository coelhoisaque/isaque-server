const express = require('express');

const rotaLivros = require('./rotas/livros');
const rotaFavoritos = require('./rotas/favoritos');

const app = express();

app.use(express.json());

app.use('/livros', rotaLivros);

app.use('/favoritos', rotaFavoritos);

const port = 8000;

app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});