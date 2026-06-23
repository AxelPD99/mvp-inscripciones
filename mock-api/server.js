const express = require("express");
const colegiados = require("./colegiados.json");

const app = express();

const PORT = 3001;

// Obtener colegiado por DNI
app.get("/colegiados/:dni", (req, res) => {

    const { dni } = req.params;

    const colegiado = colegiados.find(c => c.dni === dni);

    if (!colegiado) {
        return res.status(404).json({
            mensaje: "Colegiado no encontrado"
        });
    }

    res.json(colegiado);
});

app.listen(PORT, () => {
    console.log(`API Mock ejecutándose en puerto ${PORT}`);
});