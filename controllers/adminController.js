const bcrypt = require("bcryptjs");

const {
  User,
  Commissariat,
  Crime,
  Criminal,
  ActivityLog
} = require("../models");

const {
  logActivity
} = require("../utils/logger");

//
// CREATE COMMISSARIAT
//
exports.createCommissariat =
  async (req, res) => {
    try {
      const {
        name,
        username,
        password,
        address
      } = req.body;

      const exist =
        await User.findOne({
          where: { username }
        });

      if (exist) {
        return res.status(400).json({
          message:
            "Username existe déjà"
        });
      }

      const hash =
        await bcrypt.hash(
          password,
          10
        );

      const user = await User.create({
        name,
        username,
        password: hash,
        role: "commissariat"
      });

      const commissariat =
        await Commissariat.create({
          address,
          UserId: user.id
        });

      await logActivity(
        req.user.id,
        "CREATE_COMMISSARIAT",
        `Création commissariat ${name}`
      );

      res.json({
        message:
          "Commissariat créé",
        commissariat
      });
    } catch (error) {
      res.status(500).json({
        error: error.message
      });
    }
  };


exports.createObservateur =
  async (req, res) => {
    try {
      const {
        name,
        username,
        password
      } = req.body;

      const exist =
        await User.findOne({
          where: { username }
        });

      if (exist) {
        return res.status(400).json({
          message:
            "Username existe déjà"
        });
      }

      const hash =
        await bcrypt.hash(
          password,
          10
        );

      const user = await User.create({
        name,
        username,
        password: hash,
        role: "observateur"
      });

      await logActivity(
        req.user.id,
        "CREATE_OBSERVATEUR",
        `Création observateur ${name}`
      );

      res.json({
        message:
          "Observateur créé",
        user
      });
    } catch (error) {
      res.status(500).json({
        error: error.message
      });
    }
  };


exports.createCrime = async (
  req,
  res
) => {
  try {
    const crime = await Crime.create({
      name: req.body.name
    });

    await logActivity(
      req.user.id,
      "CREATE_CRIME",
      `Création crime ${crime.name}`
    );

    res.json(crime);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};


exports.getCrimes = async (
  req,
  res
) => {
  try {
    const crimes =
      await Crime.findAll();

    res.json(crimes);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};


exports.getCommissariats =
  async (req, res) => {
    try {
      const commissariats =
        await Commissariat.findAll({
          include: [User]
        });

      res.json(commissariats);
    } catch (error) {
      res.status(500).json({
        error: error.message
      });
    }
  };


exports.updateCommissariat =
  async (req, res) => {
    try {
      const commissariat =
        await Commissariat.findByPk(
          req.params.id
        );

      if (!commissariat) {
        return res.status(404).json({
          message:
            "Commissariat introuvable"
        });
      }

      await commissariat.update({
        address:
          req.body.address
      });

      const user =
        await User.findByPk(
          commissariat.UserId
        );

      if (req.body.name) {
        user.name = req.body.name;
      }

      if (req.body.username) {
        user.username =
          req.body.username;
      }

      await user.save();

      await logActivity(
        req.user.id,
        "UPDATE_COMMISSARIAT",
        `Modification commissariat ${user.name}`
      );

      res.json({
        message:
          "Commissariat modifié"
      });
    } catch (error) {
      res.status(500).json({
        error: error.message
      });
    }
  };


exports.blockUser = async (
  req,
  res
) => {
  try {
    const user =
      await User.findByPk(
        req.params.id
      );

    if (!user) {
      return res.status(404).json({
        message:
          "Utilisateur introuvable"
      });
    }

    user.blocked = true;

    await user.save();

    await logActivity(
      req.user.id,
      "BLOCK_USER",
      `Blocage utilisateur ${user.username}`
    );

    res.json({
      message:
        "Utilisateur bloqué"
    });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};


exports.unblockUser =
  async (req, res) => {
    try {
      const user =
        await User.findByPk(
          req.params.id
        );

      if (!user) {
        return res.status(404).json({
          message:
            "Utilisateur introuvable"
        });
      }

      user.blocked = false;

      await user.save();

      await logActivity(
        req.user.id,
        "UNBLOCK_USER",
        `Déblocage utilisateur ${user.username}`
      );

      res.json({
        message:
          "Utilisateur débloqué"
      });
    } catch (error) {
      res.status(500).json({
        error: error.message
      });
    }
  };


exports.getUsers = async (
  req,
  res
) => {
  try {
    const users =
      await User.findAll();

    res.json(users);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};


exports.statistics = async (
  req,
  res
) => {
  try {
    const totalUsers =
      await User.count();

    const totalCriminals =
      await Criminal.count();

    const totalCrimes =
      await Crime.count();

    const totalCommissariats =
      await Commissariat.count();

    res.json({
      totalUsers,
      totalCriminals,
      totalCrimes,
      totalCommissariats
    });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};

exports.getObservateurs = async (req, res) => {
  try {
    const users = await User.findAll({
      where: { role: "observateur" }
    });

    res.json(users);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};


exports.updateObservateur = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);

    if (!user || user.role !== "observateur") {
      return res.status(404).json({
        message: "Observateur introuvable"
      });
    }

    if (req.body.name) user.name = req.body.name;
    if (req.body.username) user.username = req.body.username;

    if (req.body.password) {
      const bcrypt = require("bcryptjs");
      user.password = await bcrypt.hash(req.body.password, 10);
    }

    await user.save();

    await logActivity(
      req.user.id,
      "UPDATE_OBSERVATEUR",
      `Modification observateur ${user.username}`
    );

    res.json({
      message: "Observateur modifié",
      user
    });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};

exports.deleteObservateur = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);

    if (!user || user.role !== "observateur") {
      return res.status(404).json({
        message: "Observateur introuvable"
      });
    }

    await user.destroy();

    await logActivity(
      req.user.id,
      "DELETE_OBSERVATEUR",
      `Suppression observateur ${user.username}`
    );

    res.json({
      message: "Observateur supprimé"
    });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};

exports.getLogs = async (
  req,
  res
) => {
  try {
    const logs =
      await ActivityLog.findAll({
        include: [User]
      });

    res.json(logs);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};