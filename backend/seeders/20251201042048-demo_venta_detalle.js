'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('venta_detalles', [
      {
        id_venta: 1,
        id_producto: 1,
        cantidad: 2,
        precio_unitario: 50.25,
        subtotal: 100.50,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id_venta: 1,
        id_producto: 2,
        cantidad: 1,
        precio_unitario: 50.00,
        subtotal: 50.00,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id_venta: 2,
        id_producto: 2,
        cantidad: 3,
        precio_unitario: 99.99,
        subtotal: 299.97,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('venta_detalles', null, {});
  }
};
