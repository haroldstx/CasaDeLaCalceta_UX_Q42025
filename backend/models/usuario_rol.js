"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class usuario_rol extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      usuario_rol.belongsTo(models.usuario, {
        foreignKey: "id_usuario",
        as: "usuario",
      });
      usuario_rol.belongsTo(models.rol, {
        foreignKey: "id_rol",
        as: "rol",
      });
    }
  }
  usuario_rol.init(
    {
      id_usuario: DataTypes.INTEGER,
      id_rol: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: "usuario_rol",
    }
  );
  return usuario_rol;
};
