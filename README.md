# MVP Inscripciones - Día del Padre

## Descripción

Sistema MVP para la gestión de inscripciones al evento institucional "Día del Padre".

La solución permite:

* Registrar solicitudes de inscripción.
* Validar colegiados mediante una API Mock.
* Gestionar solicitudes desde un panel administrativo.
* Aprobar o rechazar solicitudes.
* Controlar el aforo máximo del evento.
* Persistir información en SQLite.
* Ejecutar toda la solución mediante Docker Compose.

---

## Tecnologías Utilizadas

* Lenguaje: JavaScript
* Entorno de ejecución: Node.js
* Framework: Express
* Base de datos: SQLite
* Cliente HTTP: Axios
* Contenedores: Docker
* Orquestación: Docker Compose

---

## Estructura del Proyecto

/controllers
/db
/mock-api
/public
/routes
/services
/src

---

## Ejecución Local

Instalar dependencias:

```bash
npm install
```

Ejecutar API Mock:

```bash
node mock-api/server.js
```

Ejecutar aplicación principal:

```bash
node src/app.js
```

Portal de inscripción:

http://localhost:3000

Dashboard administrativo:

http://localhost:3000/admin.html

---

## Ejecución con Docker

Construir y levantar todos los servicios:

```bash
docker compose up --build
```

La aplicación estará disponible en:

http://localhost:3000

Dashboard administrativo:

http://localhost:3000/admin.html

---

## Persistencia

Se utiliza SQLite como base de datos local.

La estructura se inicializa automáticamente a partir del archivo:

```text
db/schema.sql
```

---

## Control de Aforo

El sistema implementa una restricción de aforo máximo para el evento.

Antes de aprobar una solicitud se verifica la cantidad de participantes aprobados. Si se alcanza el límite configurado, no se permiten nuevas aprobaciones.

---

## API Mock de Colegiados

La API Mock expone información de colegiados utilizada para validar:

* Estado habilitado.
* Consejo departamental.
* Restricción administrativa.

Endpoint:

```text
GET /colegiados/:dni
```
