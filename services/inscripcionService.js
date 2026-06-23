const db = require("../db/database");

function crearSolicitud(dni, nombre, imagenDniHijo) {

    return new Promise((resolve, reject) => {

        const sql = `
            INSERT INTO solicitudes
            (
                dni_padre,
                nombre_padre,
                imagen_dni_hijo,
                estado
            )
            VALUES (?, ?, ?, ?)
        `;

        db.run(
            sql,
            [dni, nombre, imagenDniHijo, "PENDIENTE"],
            function (err) {

                if (err) {
                    reject(err);
                    return;
                }

                resolve(this.lastID);
            }
        );
    });
}

function obtenerSolicitudPorDni(dni) {

    return new Promise((resolve, reject) => {

        const sql = `
            SELECT *
            FROM solicitudes
            WHERE dni_padre = ?
        `;

        db.get(
            sql,
            [dni],
            (err, row) => {

                if (err) {
                    reject(err);
                    return;
                }

                resolve(row);
            }
        );
    });
}

module.exports = {
    crearSolicitud,
    obtenerSolicitudPorDni
};