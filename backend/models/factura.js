'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class factura extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      factura.belongsTo(models.venta, {
        foreignKey: 'id_venta',
        as: 'venta'
      });
      
      
    }
  }
  factura.init({
    id_venta: DataTypes.INTEGER,
    numero_factura: DataTypes.STRING,
    fecha_emision: DataTypes.STRING,
    total: DataTypes.DOUBLE,
    estado: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'factura',
  });
  return factura;
};