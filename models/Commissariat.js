const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

module.exports = sequelize.define(
  "Commissariat",
  {
    address: DataTypes.STRING
  }
);