'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    return queryInterface.bulkInsert('privilegios', [
      { id: 1, nombre_privilegio: 'crear_producto', createdAt: new Date(), updatedAt: new Date() },
      { id: 2, nombre_privilegio: 'editar_producto', createdAt: new Date(), updatedAt: new Date() },
      { id: 3, nombre_privilegio: 'eliminar_producto', createdAt: new Date(), updatedAt: new Date() },
      { id: 4, nombre_privilegio: 'ver_reportes', createdAt: new Date(), updatedAt: new Date() },
      { id: 5, nombre_privilegio: 'gestionar_usuarios', createdAt: new Date(), updatedAt: new Date() }
    ]);
  },

  async down (queryInterface, Sequelize) {
    return queryInterface.bulkDelete('privilegios', {
      nombre_privilegio: [
        'crear_producto',
        'editar_producto',
        'eliminar_producto',
        'ver_reportes',
        'gestionar_usuarios'
      ]
    }, {});
  }
};