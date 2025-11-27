'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addConstraint('inventario_transaccions', {
      fields: ['id_usuario'],
      type: 'foreign key',
      name: 'fk_inventario_usuario',
      references: {
        table: 'usuarios',
        field: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
    });

    // FK inventario_transaccions → productos.id
    await queryInterface.addConstraint('inventario_transaccions', {
      fields: ['id_producto'],
      type: 'foreign key',
      name: 'fk_inventario_producto',
      references: {
        table: 'productos',
        field: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeConstraint(
      'inventario_transaccions',
      'fk_inventario_usuario'
    );

    await queryInterface.removeConstraint(
      'inventario_transaccions',
      'fk_inventario_producto'
    );
  },
};
