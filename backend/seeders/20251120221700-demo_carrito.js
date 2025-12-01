'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.bulkInsert('carritos', [
      {
        estado: 'activo',
        id_usuario: 1,       
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        estado: 'activo',
        id_usuario: 2,      
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.bulkDelete('carritos', null, {});
  }
};
