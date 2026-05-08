require("dotenv").config();

const bcrypt = require("bcryptjs");

const sequelize = require("../config/db");

const { User } = require("../models");

async function createAdmin() {
  try {
    await sequelize.sync();

    const adminExist =
      await User.findOne({
        where: {
          username: "admin"
        }
      });

    if (adminExist) {
      console.log(
        "Admin existe déjà"
      );

      process.exit();
    }

    const hashedPassword =
      await bcrypt.hash(
        "admin123",
        10
      );

    const admin = await User.create({
      name: "Super Admin",

      username: "admin",

      password: hashedPassword,

      role: "admin"
    });

    console.log(
      "Admin créé avec succès"
    );

    console.log({
      username: "admin",
      password: "admin123"
    });

    process.exit();
  } catch (error) {
    console.log(error);

    process.exit(1);
  }
}

createAdmin();