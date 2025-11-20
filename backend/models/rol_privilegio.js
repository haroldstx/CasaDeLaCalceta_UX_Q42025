'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class rol_privilegio extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      rol_privilegio.belongsTo(models.rol, { 
        foreignKey: 'id_rol',
        as: 'rol'
      });
      rol_privilegio.belongsTo(models.privilegio, { 
        foreignKey: 'id_privilegio',
        as: 'privilegio'
      });
    }
  }
  rol_privilegio.init({
    id_rol: DataTypes.INTEGER,
    id_privilegio: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'rol_privilegio',
  });
  return rol_privilegio;
};