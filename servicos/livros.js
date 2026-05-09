const fs = require('fs');

function getTodosLivros(req, res) {
    return JSON.parse(fs.readFileSync('./livros.json'));
}

function getLivroPorId(id) {
    const livros = getTodosLivros();
    // const livro = livros.filter((livro) => livro.id === id)[0];
    const livro = livros.find((livro) => livro.id == id);
    return livro;
}

function insereLivro(dados) {
    const livros = getTodosLivros();
    const novaListadeLivros = [...livros, dados];
    fs.writeFileSync('./livros.json', JSON.stringify(novaListadeLivros));

}


function modificaLivro(modificacoes, id) {
    let livrosAtuais = JSON.parse(fs.readFileSync('./livros.json'));
    let indiceModificado = livrosAtuais.findIndex((livro) => livro.id == id);


    const conteudoMudado = {
        ...livrosAtuais[indiceModificado],
        ...modificacoes
    }
    livrosAtuais[indiceModificado] = conteudoMudado;
    fs.writeFileSync('./livros.json', JSON.stringify(livrosAtuais));
}

function deletarLivroPorId(id) {
    
    const livrosAtuais = JSON.parse(fs.readFileSync('./livros.json'));
    const livrosFiltrados = livrosAtuais.filter((livro) => livro.id !== String(id) && livro.id !== Number(id));
    fs.writeFileSync('./livros.json', JSON.stringify(livrosFiltrados));
}

module.exports = {
    getTodosLivros,
    getLivroPorId,
    insereLivro,
    modificaLivro,
    deletarLivroPorId
};