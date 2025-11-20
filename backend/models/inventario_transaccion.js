'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class inventario_transaccion extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      inventario_transaccion.belongsTo(models.usuario, { 
        foreignKey: 'id_usuario',
        as: 'usuario'
      });
      inventario_transaccion.belongsTo(models.producto, { 
        foreignKey: 'id_producto',
        as: 'producto'
      });
    }
  }
  inventario_transaccion.init({
    id_usuario: DataTypes.INTEGER,
    id_producto: DataTypes.INTEGER,
    cantidad: DataTypes.INTEGER,
    tipo_transaccion: DataTypes.STRING,
    comentario: DataTypes.STRING,
    fecha: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'inventario_transaccion',
  });
  return inventario_transaccion;
};