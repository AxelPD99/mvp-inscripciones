const axios = require("axios");

async function obtenerColegiadoPorDni(dni) {
    try {
        const response = await axios.get(
            `http://localhost:3001/colegiados/${dni}`
        );

        return response.data;
    } catch (error) {
        return null;
    }
}

module.exports = {
    obtenerColegiadoPorDni
};