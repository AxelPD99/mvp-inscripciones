const {
    obtenerMetricas,
    obtenerPendientes,
    aprobarSolicitud
} = require("../services/adminService");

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

module.exports = {
    listarMetricas,
    listarPendientes,
    aprobar
};