const {
    getTodosFavoritos,
    insereFavorito
} = require('../servicos/favoritos');

function getFavoritos(req, res) {

    try {

        const favoritos = getTodosFavoritos();

        res.send(favoritos);

    } catch (error) {

        res.status(500);
        res.send(error.message);

    }
}

function postFavorito(req, res) {

    try {

        const id = req.params.id;

        insereFavorito(id);

        res.send("Livro favoritado com sucesso");

    } catch (error) {

        res.status(500);
        res.send(error.message);

    }
}

module.exports = {
    getFavoritos,
    postFavorito
};