const natural = require("natural");
const { Op } = require("sequelize");

exports.smartSearch = (
  fullname
) => {
  return {
    [Op.or]: [
      {
        fullname: {
          [Op.like]:
            `%${fullname}%`
        }
      },

      {
        fullname_soundex:
          natural.Metaphone.process(
            fullname
          )
      }
    ]
  };
};