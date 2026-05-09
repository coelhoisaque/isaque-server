const { Router } = require('express');

const {
    getFavoritos,
    postFavorito
} = require('../controladores/favoritos');

const router = Router();

router.get("/", getFavoritos);

router.post("/:id", postFavorito);

module.exports = router;