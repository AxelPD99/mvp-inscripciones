const express = require("express");

const {
    listarMetricas,
    listarPendientes,
    aprobar,
    rechazar
} = require("../controllers/adminController");

const router = express.Router();

router.get("/metricas", listarMetricas);

router.get("/pendientes", listarPendientes);

router.patch("/aprobar/:id", aprobar);

router.patch("/rechazar/:id", rechazar);

module.exports = router;