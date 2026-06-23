const express = require("express");

const {
    listarMetricas,
    listarPendientes,
    aprobar
} = require("../controllers/adminController");

const router = express.Router();

router.get("/metricas", listarMetricas);

router.get("/pendientes", listarPendientes);

router.patch("/aprobar/:id", aprobar);

module.exports = router;