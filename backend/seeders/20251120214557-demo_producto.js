"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.bulkInsert("productos", [
      {
        id: 1,
        nombre: "Calcetines Harry Potter",
        precio: 150,
        descripcion: "Calcetines temáticos",
        talla: "M",
        color: "Multicolor",
        stock: "50",
        id_subcategoria: 2,
        activo: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 2,
        nombre: "Calcetines South Park",
        precio: 150,
        descripcion: "Calcetines temáticos",
        talla: "M",
        color: "Multicolor",
        stock: "50",
        id_subcategoria: 2,
        activo: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 3,
        nombre: "Calcetines Snoopy",
        precio: 150,
        descripcion: "Calcetines temáticos",
        talla: "M",
        color: "Multicolor",
        stock: "50",
        id_subcategoria: 2,
        activo: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 4,
        nombre: "Calcetines Grinch",
        precio: 150,
        descripcion: "Calcetines temáticos",
        talla: "M",
        color: "Multicolor",
        stock: "50",
        id_subcategoria: 2,
        activo: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.bulkDelete(
      "productos",
      {
        nombre: [
          "Calcetines Harry Potter",
          "Calcetines South Park",
          "Calcetines Snoopy",
          "Calcetines Grinch",
        ],
      },
      {}
    );
  },
};
