"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.bulkInsert("usuarios", [
      {
        id: 1,
        nombre_usuario: "admin",
        correo: "admin@casadelacalceta.test",
        password: "admin123",
        nombre: "Administrador",
        telefono: "0000-0000",
        direccion: "Altara",
        Habilitado: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 2,
        nombre_usuario: "cliente1",
        correo: "cliente1@casadelacalceta.test",
        password: "cliente123",
        nombre: "Cliente Uno",
        telefono: "555-0002",
        direccion: "Los Carmenes",
        Habilitado: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.bulkDelete(
      "usuarios",
      {
        correo: ["admin@casadelacalceta.test", "cliente1@casadelacalceta.test"],
      },
      {}
    );
  },
};
