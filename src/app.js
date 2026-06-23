const express = require("express");
const path = require("path");

const db = require("../db/database");
const inscripcionRoutes = require("../routes/inscripcionRoutes");
const adminRoutes = require("../routes/adminRoutes");

const app = express();

const PORT = 3000;

app.use(express.json());

app.use(
    express.static(
        path.join(__dirname, "../public")
    )
);

app.use("/inscripciones", inscripcionRoutes);
app.use("/admin", adminRoutes);

app.get("/", (req, res) => {
    res.send("MVP Inscripciones funcionando");
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en puerto ${PORT}`);
});