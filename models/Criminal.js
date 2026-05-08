const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const natural = require("natural");

const Criminal = sequelize.define(
  "Criminal",
  {
    fullname: DataTypes.STRING,

    fullname_soundex:
      DataTypes.STRING,

    description: DataTypes.TEXT,

    address: DataTypes.STRING,

    photo_criminal:
      DataTypes.STRING,

    photo_proof:
      DataTypes.TEXT
  }
);

Criminal.beforeCreate((c) => {
  c.fullname_soundex =
    natural.Metaphone.process(
      c.fullname
    );
});

module.exports = Criminal;