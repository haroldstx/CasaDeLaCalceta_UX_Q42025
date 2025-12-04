'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('facturas', [
      {
        id_venta: 1,
        fecha_emision: new Date(),
        total: 150.50,         
        estado: 'Emitida',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id_venta: 2,
        fecha_emision: new Date(),
        total: 299.99,         
        estado: 'Emitida',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('facturas', null, {});
  }
};
