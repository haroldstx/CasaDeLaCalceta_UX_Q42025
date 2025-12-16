'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('venta', [
      {
        id_cliente: 1,
        id_empleado: 1,
        metodo_pago: 'Efectivo',
        total: 150.50,
        estado_pago: 'Pendiente',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id_cliente: 2,
        id_empleado: 2,
        metodo_pago: 'Transferencia',
        total: 299.99,
        estado_pago: 'Finalizado/Entregado',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('venta', null, {});
  }
};

