const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

module.exports = sequelize.define(
  "RefreshToken",
  {
    token: DataTypes.TEXT
  }
);