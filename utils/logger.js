const {
  ActivityLog
} = require("../models");

exports.logActivity = async (
  userId,
  action,
  description
) => {
  await ActivityLog.create({
    UserId: userId,
    action,
    description
  });
};