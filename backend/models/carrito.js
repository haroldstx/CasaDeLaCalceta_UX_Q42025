'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  const carrito = sequelize.define("Carrito", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_usuario: { type: DataTypes.INTEGER }
  });

  carrito.associate = (models) => {
    carrito.hasMany(models.carrito_detalle, {
      foreignKey: "id_carrito",
      as: "carrito_detalle"
    });
  };
  carrito.init({
    estado: DataTypes.STRING,
    id_usuario: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'carrito',
  });
  return carrito;
};