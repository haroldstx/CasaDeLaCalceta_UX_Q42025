"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.bulkInsert("producto_imagens", [
      {
        imagen: "public/uploads/productos/HarryPoter.png",
        id_producto: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        imagen: "public/uploads/productos/SouthPark.png",
        id_producto: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        imagen: "public/uploads/productos/Snoopy.png",
        id_producto: 3,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        imagen: "public/uploads/productos/Grinch.png",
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
