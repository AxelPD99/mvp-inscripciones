CREATE TABLE IF NOT EXISTS solicitudes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    dni_padre TEXT NOT NULL,
    nombre_padre TEXT NOT NULL,
    imagen_dni_hijo TEXT,
    estado TEXT NOT NULL,
    observacion TEXT,
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    fecha_revision DATETIME
);