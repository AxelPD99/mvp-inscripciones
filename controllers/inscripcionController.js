const {
    obtenerColegiadoPorDni
} = require("../services/colegiadoService");

const {
    crearSolicitud,
    obtenerSolicitudPorDni
} = require("../services/inscripcionService");

async function crearInscripcion(req, res) {

    const {
        dni,
        nombre,
        imagenDniHijo
    } = req.body;

    const solicitudExistente =
        await obtenerSolicitudPorDni(dni);

    if (solicitudExistente) {
        return res.status(409).json({
            mensaje: "Ya existe una solicitud para este DNI"
        });
    }

    const colegiado = await obtenerColegiadoPorDni(dni);

    if (!colegiado) {
        return res.status(404).json({
            mensaje: "Colegiado no encontrado"
        });
    }

    if (!colegiado.habilitado) {
        return res.status(400).json({
            mensaje: "No cumple los requisitos del evento"
        });
    }

    if (colegiado.consejo_departamental !== "Lima") {
        return res.status(400).json({
            mensaje: "No cumple los requisitos del evento"
        });
    }

    if (colegiado.es_administrativo) {
        return res.status(400).json({
            mensaje: "No cumple los requisitos del evento"
        });
    }

    const solicitudId = await crearSolicitud(
        dni,
        nombre,
        imagenDniHijo
    );

    return res.status(201).json({
        mensaje: "Solicitud registrada correctamente",
        solicitudId
    });
}

module.exports = {
    crearInscripcion
};