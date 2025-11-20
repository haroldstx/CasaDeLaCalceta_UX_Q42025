'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class privilegio extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  privilegio.init({
    nombre_privilegio: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'privilegio',
  });
  return privilegio;
};