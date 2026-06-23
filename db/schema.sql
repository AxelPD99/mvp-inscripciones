CREATE TABLE IF NOT EXISTS solicitudes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    dni_padre TEXT NOT NULL,
    nombre_padre TEXT NOT NULL,
    imagen_dni_hijo TEXT NOT NULL,
    estado TEXT NOT NULL,
    observacion TEXT,
    fecha_creacion DATETIME NOT NULL,
    fecha_revision DATETIME
);