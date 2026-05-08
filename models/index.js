const User = require("./User");
const Commissariat =
  require("./Commissariat");

const Crime = require("./Crime");
const Criminal =
  require("./Criminal");

const CriminalCrime =
  require("./CriminalCrime");

const RefreshToken =
  require("./RefreshToken");

const ActivityLog =
  require("./ActivityLog");

User.hasOne(Commissariat);
Commissariat.belongsTo(User);

Commissariat.hasMany(Criminal);
Criminal.belongsTo(Commissariat);

Criminal.belongsToMany(Crime, {
  through: CriminalCrime
});

Crime.belongsToMany(Criminal, {
  through: CriminalCrime
});

User.hasMany(RefreshToken);
RefreshToken.belongsTo(User);

User.hasMany(ActivityLog);
ActivityLog.belongsTo(User);

module.exports = {
  User,
  Commissariat,
  Crime,
  Criminal,
  CriminalCrime,
  RefreshToken,
  ActivityLog
};