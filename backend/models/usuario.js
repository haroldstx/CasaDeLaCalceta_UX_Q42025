"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class usuario extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      usuario.belongsToMany(models.rol, {
        through: models.usuario_rol,
        foreignKey: "id_usuario",
        otherKey: "id_rol",
        as: "roles",
      });

      usuario.hasMany(models.carrito, {
        foreignKey: "id_usuario",
        as: "carritos",
      });
      usuario.hasMany(models.inventario_transaccion, {
        foreignKey: "id_usuario",
        as: "transacciones",
      });
      usuario.hasMany(models.venta, {
        foreignKey: "id_cliente",
        as: "compras",
      });
      usuario.hasMany(models.venta, {
        foreignKey: "id_empleado",
        as: "ventas_realizadas",
      });
      /*
      usuario.hasMany(models.factura, {
        foreignKey: "id_usuario",
        as: "facturas",
      });
      */
    }
  }
  usuario.init(
    {
      nombre_usuario: DataTypes.STRING,
      correo: DataTypes.STRING,
      password: DataTypes.STRING,
      nombre: DataTypes.STRING,
      telefono: DataTypes.STRING,
      direccion: DataTypes.STRING,
      Habilitado: DataTypes.BOOLEAN,
    },
    {
      sequelize,
      modelName: "usuario",
    }
  );
  return usuario;
};
