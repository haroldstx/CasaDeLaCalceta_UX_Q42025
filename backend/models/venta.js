'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class venta extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      venta.belongsTo(models.usuario, { 
        foreignKey: 'id_cliente',
        as: 'cliente'
      });
      venta.belongsTo(models.usuario, { 
        foreignKey: 'id_empleado',
        as: 'empleado'
      });
      venta.belongsTo(models.metodo_pago, { 
        foreignKey: 'id_metodo_pago',
        as: 'metodo_pago'
      });
      
      venta.hasOne(models.factura, { 
        foreignKey: 'id_venta',
        as: 'factura'
      });      
    }
  }
  venta.init({
    id_cliente: DataTypes.INTEGER,
    id_empleado: DataTypes.INTEGER,
    id_metodo_pago: DataTypes.INTEGER,
    comprobante_pago: DataTypes.STRING,
    estado_pago: DataTypes.STRING,
    total: DataTypes.DOUBLE
  }, {
    sequelize,
    modelName: 'venta',
  });
  return venta;
};