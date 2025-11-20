'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class carrito extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      carrito.belongsTo(models.usuario, { 
        foreignKey: 'id_usuario',
        as: 'usuario'
      });
    }
  }
  carrito.init({
    estado: DataTypes.STRING,
    id_usuario: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'carrito',
  });
  return carrito;
};