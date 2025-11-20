'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    return queryInterface.bulkInsert('productos', [
      {
        id: 1,
        nombre: 'Calcetin de Hello Kitty - Rosado',
        precio: 19.99,
        descripcion: 'Calcetin de Hello Kitty, color rosado para adulto.',
        talla: 'Adulto',
        color: 'Rosado',
        stock: '25',
        id_subcategoria: 1,
        activo: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 2,
        nombre: 'Pantuflas - Rojo',
        precio: 14.5,
        descripcion: 'Pantuflas, disponible en varios colores.',
        talla: '10',
        color: 'Rojo',
        stock: '40',
        id_subcategoria: 2,
        activo: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down (queryInterface, Sequelize) {
    return queryInterface.bulkDelete('productos', {
      nombre: [
        'Calcetin de Hello Kitty - Rosado',
        'Pantuflas - Rojo'
      ]
    }, {});
  }
};
