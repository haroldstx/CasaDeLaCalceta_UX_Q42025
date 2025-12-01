'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.bulkInsert('carrito_detalles', [
      {
        id_carrito: 1,        
        id_producto: 1,      
        cantidad: 2,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id_carrito: 2,
        id_producto: 2,
        cantidad: 4,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.bulkDelete('carrito_detalles', null, {});
  }
};

