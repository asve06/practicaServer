var express = require("express");
var router = express.Router();

const Sequelize = require("sequelize");
const { proyecto } = require("../models");

/**
 * Obtener todos los proyectos (JSON)
 */
router.get("/findAll/json", function (req, res) {
  proyecto
    .findAll({
      attributes: { exclude: ["updatedAt"] },
    })
    .then((result) => res.json(result))
    .catch((error) => res.status(400).send(error));
});

// Guardar proyecto
router.post("/add", async (req, res) => {
  const { grupo, titulo, calificacion } = req.body;
  const nuevo = await proyecto
    .create({
      grupo,
      titulo,
      calificacion,
      createdAt: new Date(),
      updatedAt: new Date(),
    })
    .then(() => {
      res.status(201).send("Proyecto guardado exitosamente.");
    })
    .catch((error) => {
      res.status(500).send("Error al guardar el proyecto.");
    });
});

module.exports = router;