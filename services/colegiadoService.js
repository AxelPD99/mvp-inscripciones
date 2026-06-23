const axios = require("axios");

const API_URL =
    process.env.COLEGIADOS_API_URL ||
    "http://localhost:3001";

async function obtenerColegiadoPorDni(dni) {

    try {

        const response = await axios.get(
            `${API_URL}/colegiados/${dni}`
        );

        return response.data;

    } catch (error) {

        return null;
    }
}

module.exports = {
    obtenerColegiadoPorDni
};