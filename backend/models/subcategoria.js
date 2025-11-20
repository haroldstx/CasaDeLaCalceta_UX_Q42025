'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class subcategoria extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  subcategoria.init({
    nombre_subcategoria: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'subcategoria',
  });
  return subcategoria;
};