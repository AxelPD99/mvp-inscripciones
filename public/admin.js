async function cargarMetricas() {

    const respuesta =
        await fetch("/admin/metricas");

    const data =
        await respuesta.json();

    document.getElementById("total").innerText =
        data.total;

    document.getElementById("pendientes").innerText =
        data.pendientes;

    document.getElementById("aprobados").innerText =
        data.aprobados;

    document.getElementById("rechazados").innerText =
        data.rechazados;
}

async function cargarPendientes() {

    const respuesta =
        await fetch("/admin/pendientes");

    const pendientes =
        await respuesta.json();

    const contenedor =
        document.getElementById(
            "listaPendientes"
        );

    contenedor.innerHTML = "";

    pendientes.forEach(
        function (solicitud) {

            const div =
                document.createElement("div");

            div.innerHTML = `
                <hr>
                <p>ID: ${solicitud.id}</p>
                <p>DNI: ${solicitud.dni_padre}</p>
                <p>Nombre: ${solicitud.nombre_padre}</p>
                <p>Imagen: ${solicitud.imagen_dni_hijo}</p>

                <button onclick="aprobar(${solicitud.id})">
                    Aprobar
                </button>

                <button onclick="rechazar(${solicitud.id})">
                    Rechazar
                </button>
            `;

            contenedor.appendChild(div);
        }
    );
}

async function aprobar(id) {

    await fetch(
        `/admin/aprobar/${id}`,
        {
            method: "PATCH"
        }
    );

    cargarMetricas();
    cargarPendientes();
}

async function rechazar(id) {

    const observacion =
        prompt(
            "Ingrese observación:"
        );

    if (!observacion) {
        return;
    }

    await fetch(
        `/admin/rechazar/${id}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type":
                    "application/json"
            },
            body: JSON.stringify({
                observacion
            })
        }
    );

    cargarMetricas();
    cargarPendientes();
}

cargarMetricas();
cargarPendientes();