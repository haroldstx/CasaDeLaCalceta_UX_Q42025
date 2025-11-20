'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class venta_detalle extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      venta_detalle.belongsTo(models.venta, { 
        foreignKey: 'id_venta',
        as: 'venta'
      });
      venta_detalle.belongsTo(models.producto, { 
        foreignKey: 'id_producto',
        as: 'producto'
      });
    }
  }
  venta_detalle.init({
    id_venta: DataTypes.INTEGER,
    id_producto: DataTypes.INTEGER,
    cantidad: DataTypes.INTEGER,
    precio_unitario: DataTypes.DOUBLE,
    subtotal: DataTypes.DOUBLE
  }, {
    sequelize,
    modelName: 'venta_detalle',
  });
  return venta_detalle;
};