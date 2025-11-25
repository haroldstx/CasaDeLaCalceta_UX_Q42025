"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("subcategoria", "id_categoria", {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: "categoria",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("subcategoria", "id_categoria");
  },
};
