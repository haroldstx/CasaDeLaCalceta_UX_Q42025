"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.bulkInsert("subcategoria", [
      {
        id: 1,
        nombre_subcategoria: "Invierno",
        id_categoria: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 2,
        nombre_subcategoria: "Navidad",
        id_categoria: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.bulkDelete(
      "subcategoria",
      {
        nombre_subcategoria: ["Invierno", "Navidad"],
      },
      {}
    );
  },
};
