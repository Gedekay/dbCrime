const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const {
  User,
  RefreshToken
} = require("../models");

exports.login = async (req, res) => {
  const { username, password } =
    req.body;

  const user = await User.findOne({
    where: { username }
  });

  if (!user)
    return res
      .status(404)
      .json({ message: "Introuvable" });

  const valid =
    await bcrypt.compare(
      password,
      user.password
    );

  if (!valid)
    return res
      .status(400)
      .json({
        message: "Mot de passe faux"
      });

  const accessToken = jwt.sign(
    {
      id: user.id,
      role: user.role
    },
    process.env.ACCESS_SECRET,
    { expiresIn: "15m" }
  );

  const refreshToken = jwt.sign(
    { id: user.id },
    process.env.REFRESH_SECRET,
    { expiresIn: "7d" }
  );

  await RefreshToken.create({
    token: refreshToken,
    UserId: user.id
  });

  res.json({
    accessToken,
    refreshToken
  });
};

exports.refresh = async (
  req,
  res
) => {
  const { refreshToken } =
    req.body;

  const token =
    await RefreshToken.findOne({
      where: {
        token: refreshToken
      }
    });

  if (!token)
    return res
      .status(403)
      .json({
        message: "Invalide"
      });

  jwt.verify(
    refreshToken,
    process.env.REFRESH_SECRET,
    (err, decoded) => {
      if (err)
        return res
          .status(403)
          .json({
            message: "Expiré"
          });

      const accessToken =
        jwt.sign(
          {
            id: decoded.id
          },
          process.env.ACCESS_SECRET,
          {
            expiresIn: "15m"
          }
        );

      res.json({
        accessToken
      });
    }
  );
};