'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    return queryInterface.bulkInsert('rol_privilegios', [
      // administrador (id_rol = 1) -> todos los privilegios (ids 1..5)
      { id_rol: 1, id_privilegio: 1, createdAt: new Date(), updatedAt: new Date() },
      { id_rol: 1, id_privilegio: 2, createdAt: new Date(), updatedAt: new Date() },
      { id_rol: 1, id_privilegio: 3, createdAt: new Date(), updatedAt: new Date() },
      { id_rol: 1, id_privilegio: 4, createdAt: new Date(), updatedAt: new Date() },
      { id_rol: 1, id_privilegio: 5, createdAt: new Date(), updatedAt: new Date() },

      // cliente (id_rol = 2) -> privilegios básicos
      { id_rol: 2, id_privilegio: 4, createdAt: new Date(), updatedAt: new Date() }
    ]);
  },

  async down (queryInterface, Sequelize) {
    return queryInterface.bulkDelete('rol_privilegios', {
      [Sequelize.Op.or]: [
        { id_rol: 1, id_privilegio: 1 },
        { id_rol: 1, id_privilegio: 2 },
        { id_rol: 1, id_privilegio: 3 },
        { id_rol: 1, id_privilegio: 4 },
        { id_rol: 1, id_privilegio: 5 },
        { id_rol: 2, id_privilegio: 4 }
      ]
    }, {});
  }
};
