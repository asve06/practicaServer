"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "proyectos",
      [
        {
          grupo: "Grupo A",
          titulo: "Proyecto de Programacion Web",
          calificacion: 10,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          grupo: "Grupo B",
          titulo: "Proyecto de reciclaje",
          calificacion: 7,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("proyectos", null, {});
  },
};