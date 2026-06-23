const express = require("express");
const db = require("../db/database");
const inscripcionRoutes = require("../routes/inscripcionRoutes");

const app = express();

const PORT = 3000;

app.use(express.json());

app.use("/inscripciones", inscripcionRoutes);

app.get("/", (req, res) => {
    res.send("MVP Inscripciones funcionando");
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en puerto ${PORT}`);
});