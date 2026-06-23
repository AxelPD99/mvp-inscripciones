const express = require("express");

const {
    crearInscripcion
} = require("../controllers/inscripcionController");

const router = express.Router();

router.post("/", crearInscripcion);

module.exports = router;