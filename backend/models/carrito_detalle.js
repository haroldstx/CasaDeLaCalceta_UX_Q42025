'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class carrito_detalle extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      carrito_detalle.belongsTo(models.carrito, { 
        foreignKey: 'id_carrito',
        as: 'carrito'
      });
      carrito_detalle.belongsTo(models.producto, { 
        foreignKey: 'id_producto',
        as: 'producto'
      });

    }
  }
  carrito_detalle.init({
    id_carrito: DataTypes.INTEGER,
    id_producto: DataTypes.INTEGER,
    cantidad: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'carrito_detalle',
  });
  return carrito_detalle;
};