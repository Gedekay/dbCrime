const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

module.exports = sequelize.define(
  "CriminalCrime",
  {
    description: DataTypes.TEXT,

    photo_proof: DataTypes.STRING
  }
);