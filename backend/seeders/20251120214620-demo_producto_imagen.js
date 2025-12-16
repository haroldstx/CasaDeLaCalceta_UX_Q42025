"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.bulkInsert("producto_imagens", [
      {
        id: 1,
        imagen: "/uploads/productos/HarryPoter.png",
        id_producto: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 2,
        imagen: "/uploads/productos/SouthPark.png",
        id_producto: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 3,
        imagen: "/uploads/productos/Snoopy.png",
        id_producto: 3,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 4,
        imagen: "/uploads/productos/Grinch.png",
        id_producto: 4,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.bulkDelete(
      "producto_imagens",
      {
        id: [1, 2, 3, 4],
      },
      {}
    );
  },
};
