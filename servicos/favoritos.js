const fs = require('fs');

function getTodosFavoritos() {

    return JSON.parse(
        fs.readFileSync('./favoritos.json')
    );
}

function insereFavorito(id) {

    const favoritos = JSON.parse(
        fs.readFileSync('./favoritos.json')
    );

    const livros = JSON.parse(
        fs.readFileSync('./livros.json')
    );

    const livroInserido = livros.find(
        (livro) =>
            livro.id === String(id) ||
            livro.id === Number(id)
    );

    if (livroInserido) {

        const novaListaDeFavoritos = [
            ...favoritos,
            livroInserido
        ];

        fs.writeFileSync(
            './favoritos.json',
            JSON.stringify(novaListaDeFavoritos)
        );

    } else {

        throw new Error(
            "Livro não encontrado para favoritar"
        );
    }
}

module.exports = {
    getTodosFavoritos,
    insereFavorito
};