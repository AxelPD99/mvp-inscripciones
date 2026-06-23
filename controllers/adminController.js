const {
    obtenerMetricas,
    obtenerPendientes,
    aprobarSolicitud,
    rechazarSolicitud,
    contarAprobados
} = require("../services/adminService");

const AFORO_MAXIMO = 100;

async function listarMetricas(req, res) {

    const metricas = await obtenerMetricas();

    return res.status(200).json(metricas);
}

async function listarPendientes(req, res) {

    const pendientes = await obtenerPendientes();

    return res.status(200).json(pendientes);
}

async function aprobar(req, res) {

    const { id } = req.params;

    const aprobados = await contarAprobados();

    if (aprobados >= AFORO_MAXIMO) {
        return res.status(409).json({
            mensaje: "Aforo completo"
        });
    }

    const filasActualizadas =
        await aprobarSolicitud(id);

    if (filasActualizadas === 0) {
        return res.status(404).json({
            mensaje: "Solicitud no encontrada"
        });
    }

    console.log(
        `Invitación enviada para solicitud ${id}`
    );

    return res.status(200).json({
        mensaje: "Solicitud aprobada correctamente"
    });
}

async function rechazar(req, res) {

    const { id } = req.params;

    const { observacion } = req.body;

    if (!observacion) {
        return res.status(400).json({
            mensaje: "La observacion es obligatoria"
        });
    }

    const filasActualizadas =
        await rechazarSolicitud(id, observacion);

    if (filasActualizadas === 0) {
        return res.status(404).json({
            mensaje: "Solicitud no encontrada"
        });
    }

    console.log(`
=================================
ALERTA DE RECHAZO
Solicitud: ${id}
Motivo: ${observacion}
=================================
`);

    return res.status(200).json({
        mensaje: "Solicitud rechazada correctamente"
    });
}

module.exports = {
    listarMetricas,
    listarPendientes,
    aprobar,
    rechazar
};