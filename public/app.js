const formulario =
    document.getElementById("formInscripcion");

formulario.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();

        const dni =
            document.getElementById("dni").value;

        const nombre =
            document.getElementById("nombre").value;

        const imagenDni =
            document.getElementById("imagenDni")
                .files[0];

        const respuesta = await fetch(
            "/inscripciones",
            {
                method: "POST",
                headers: {
                    "Content-Type":
                        "application/json"
                },
                body: JSON.stringify({
                    dni,
                    nombre,
                    imagenDniHijo: imagenDni
                        ? imagenDni.name
                        : null
                })
            }
        );

        const data =
            await respuesta.json();

        document.getElementById(
            "resultado"
        ).innerText =
            data.mensaje;
    }
);