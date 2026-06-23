const db = require("../db/database");

function obtenerMetricas() {

    return new Promise((resolve, reject) => {

        const sql = `
            SELECT
                COUNT(*) as total,
                SUM(CASE WHEN estado = 'PENDIENTE' THEN 1 ELSE 0 END) as pendientes,
                SUM(CASE WHEN estado = 'APROBADO' THEN 1 ELSE 0 END) as aprobados,
                SUM(CASE WHEN estado = 'RECHAZADO' THEN 1 ELSE 0 END) as rechazados
            FROM solicitudes
        `;

        db.get(sql, [], (err, row) => {

            if (err) {
                reject(err);
                return;
            }

            resolve(row);
        });
    });
}

function contarAprobados() {

    return new Promise((resolve, reject) => {

        const sql = `
            SELECT COUNT(*) as total
            FROM solicitudes
            WHERE estado = 'APROBADO'
        `;

        db.get(sql, [], (err, row) => {

            if (err) {
                reject(err);
                return;
            }

            resolve(row.total);
        });
    });
}

function obtenerPendientes() {

    return new Promise((resolve, reject) => {

        const sql = `
            SELECT
                id,
                dni_padre,
                nombre_padre,
                imagen_dni_hijo,
                estado,
                fecha_creacion
            FROM solicitudes
            WHERE estado = 'PENDIENTE'
            ORDER BY fecha_creacion DESC
        `;

        db.all(sql, [], (err, rows) => {

            if (err) {
                reject(err);
                return;
            }

            resolve(rows);
        });
    });
}

function aprobarSolicitud(id) {

    return new Promise((resolve, reject) => {

        const sql = `
            UPDATE solicitudes
            SET
                estado = 'APROBADO',
                fecha_revision = CURRENT_TIMESTAMP
            WHERE id = ?
        `;

        db.run(
            sql,
            [id],
            function (err) {

                if (err) {
                    reject(err);
                    return;
                }

                resolve(this.changes);
            }
        );
    });
}

function rechazarSolicitud(id, observacion) {

    return new Promise((resolve, reject) => {

        const sql = `
            UPDATE solicitudes
            SET
                estado = 'RECHAZADO',
                observacion = ?,
                fecha_revision = CURRENT_TIMESTAMP
            WHERE id = ?
        `;

        db.run(
            sql,
            [observacion, id],
            function (err) {

                if (err) {
                    reject(err);
                    return;
                }

                resolve(this.changes);
            }
        );
    });
}

module.exports = {
    obtenerMetricas,
    obtenerPendientes,
    aprobarSolicitud,
    rechazarSolicitud,
    contarAprobados
};