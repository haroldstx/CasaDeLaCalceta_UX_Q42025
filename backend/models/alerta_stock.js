'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class alerta_stock extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      alerta_stock.belongsTo(models.producto, { 
        foreignKey: 'id_producto' ,
        as: 'producto'
      });

    }
  }
  alerta_stock.init({
    id_producto: DataTypes.INTEGER,
    mensaje: DataTypes.STRING,
    nivel_stock: DataTypes.INTEGER,
    //fecha: DataTypes.STRING,
    checked: DataTypes.BOOLEAN
  }, {
    sequelize,
    modelName: 'alerta_stock',
  });
  return alerta_stock;
};