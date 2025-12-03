'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.bulkInsert('inventario_transaccions', [
      {
        id_usuario: 1,
        id_producto: 1,
        cantidad: 50,
        tipo_transaccion: "entrada",
        comentario: "Ingreso inicial de mercancía",
        fecha: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id_usuario: 1,
        id_producto: 1,
        cantidad: 5,
        tipo_transaccion: "salida",
        comentario: "Venta realizada",
        fecha: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id_usuario: 2,
        id_producto: 2,
        cantidad: 30,
        tipo_transaccion: "entrada",
        comentario: "Reposición de inventario",
        fecha: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id_usuario: 2,
        id_producto: 2,
        cantidad: 3,
        tipo_transaccion: "salida",
        comentario: "Salida por pedido",
        fecha: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.bulkDelete('inventario_transaccions', null, {});
  }
};
