const { getTodosLivros, getLivroPorId, insereLivro, modificaLivro, deletarLivroPorId } = require("../servicos/livros");



function patchLivro(req, res) {
  try {
    const id = req.params.id;
    
    if (id && Number(id)) {
      const body = req.body;
      modificaLivro(body, id);
      res.send("Livro modificado com sucesso"); 
    } else {
      res.status(422); 
      res.send("Id inválido");
    }
    
  } catch (error) {
    res.status(500);
    res.send(error.message);
  }
}


function getLivros(req, res) {
  try {
    const dados = getTodosLivros();
    res.send(dados);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

function getLivro(req, res) {
  try {
    const id = req.params.id;

    if (id && Number(id)) {
      const livro = getLivroPorId(id);
      res.send(livro);
    } else {
      res.status(422).send("ID inválido");
    }

  } catch (error) {
    res.status(500).send(error.message);
  }
}

function postLivro(req, res) {
  try {
    const dados = req.body;
    insereLivro(dados);
    res.status(201).send("Livro inserido com sucesso");
  } catch (error) {
    res.status(500).send(error.message);
  }
};

function deleteLivro(req, res) {
  try {
    const id = req.params.id; 
    if (id && Number(id)) {
      deletarLivroPorId(id);
      res.send("Livro deletado com sucesso");
    } else {
      res.status(422);
      res.send("ID inválido");
    }

  } catch (error) {
    res.status(500).send(error.message);
  }
}

module.exports = {
  getLivros,
  getLivro,
  postLivro,
  patchLivro,
  deleteLivro

};
