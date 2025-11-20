'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    return queryInterface.bulkInsert('usuario_rols', [
      { id_usuario: 1, id_rol: 1, createdAt: new Date(), updatedAt: new Date() }, // admin -> administrador
      { id_usuario: 2, id_rol: 2, createdAt: new Date(), updatedAt: new Date() }  // cliente1 -> cliente
    ]);
  },

  async down (queryInterface, Sequelize) {
    return queryInterface.bulkDelete('usuario_rols', {
      [Sequelize.Op.or]: [
        { id_usuario: 1, id_rol: 1 },
        { id_usuario: 2, id_rol: 2 }
      ]
    }, {});
  }
};
