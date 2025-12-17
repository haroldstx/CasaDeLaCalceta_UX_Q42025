"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.bulkInsert("categoria", [
      {
        nombre: "Anime",
        descripcion: "Productos de diversos anime en tendencia",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        nombre: "Temporada",
        descripcion: "Productos de temporada",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        nombre: "Cartoons",
        descripcion: "Productos de diversos cartoons en tendencia",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        nombre: "Comida",
        descripcion: "Productos de diversos comida en tendencia",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.bulkDelete(
      "categoria",
      {
        nombre: ["Temporada", "Anime", "Cartoons", "Comida"],
      },
      {}
    );
  },
};
