'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('venta', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      id_cliente: {
      type: Sequelize.INTEGER,
      allowNull: false,
    },
      id_empleado: {
      type: Sequelize.INTEGER,
      allowNull: false,
    } ,
       metodo_pago: {
        type: Sequelize.STRING,
        allowNull: false
      },
      comprobante_pago: {
        type: Sequelize.STRING
      },
      estado_pago: {
        type: Sequelize.STRING
      },
      total: {
        type: Sequelize.DOUBLE
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('venta');
  }
};