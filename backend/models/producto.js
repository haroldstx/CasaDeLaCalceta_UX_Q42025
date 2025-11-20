'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class producto extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      producto.belongsTo(models.subcategoria, { 
        foreignKey: 'id_subcategoria',
        as: 'subcategoria'
      });
      producto.hasMany(models.producto_imagen, { 
        foreignKey: 'id_producto',
        as: 'imagenes'
      });
      producto.hasMany(models.inventario_transaccion, { 
        foreignKey: 'id_producto',
        as: 'transacciones'
      });
      producto.hasMany(models.venta_detalle, { 
        foreignKey: 'id_producto',
        as: 'detalles_venta'
      });
      producto.hasMany(models.carrito_detalle, { 
        foreignKey: 'id_producto',
        as: 'detalles_carrito'
      });
      
    }
  }
  producto.init({
    nombre: DataTypes.STRING,
    precio: DataTypes.DOUBLE,
    descripcion: DataTypes.STRING,
    talla: DataTypes.STRING,
    color: DataTypes.STRING,
    stock: DataTypes.STRING,
    id_subcategoria: DataTypes.INTEGER,
    activo: DataTypes.BOOLEAN
  }, {
    sequelize,
    modelName: 'producto',
  });
  return producto;
};