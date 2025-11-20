'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class metodo_pago extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  metodo_pago.init({
    tipo: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'metodo_pago',
  });
  return metodo_pago;
};