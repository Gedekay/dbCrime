const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

module.exports = sequelize.define(
  "ActivityLog",
  {
    action: DataTypes.STRING,

    description: DataTypes.TEXT
  }
);