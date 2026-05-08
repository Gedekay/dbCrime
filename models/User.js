const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

module.exports = sequelize.define("User", {
  name: DataTypes.STRING,

  username: {
    type: DataTypes.STRING,
    unique: true
  },

  password: DataTypes.STRING,

  role: {
    type: DataTypes.ENUM(
      "admin",
      "commissariat",
      "observateur"
    )
  },

  blocked: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
});