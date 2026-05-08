const {
  Criminal,
  Crime,
  Commissariat,
  User,
  ActivityLog
} = require("../models");

const {
  smartSearch
} = require("../utils/searchUtils");

const {
  logActivity
} = require("../utils/logger");

const { Op } = require("sequelize");

//
// SEARCH CRIMINALS
//
exports.search = async (
  req,
  res
) => {
  try {
    const page =
      parseInt(req.query.page) ||
      1;

    const limit =
      parseInt(req.query.limit) ||
      10;

    const offset =
      (page - 1) * limit;

    const where = {};

    //
    // Recherche fullname intelligente
    //
    if (req.query.fullname) {
      Object.assign(
        where,
        smartSearch(
          req.query.fullname
        )
      );
    }

    //
    // Filtre adresse
    //
    if (req.query.address) {
      where.address = {
        [Op.like]:
          `%${req.query.address}%`
      };
    }

    //
    // Recherche
    //
    const data =
      await Criminal.findAndCountAll({
        where,

        include: [
          {
            model: Crime
          },

          {
            model: Commissariat,
            include: [User]
          }
        ],

        limit,
        offset,

        order: [["id", "DESC"]]
      });

    //
    // Logs recherche
    //
    await logActivity(
      req.user.id,
      "SEARCH_CRIMINAL",
      `Recherche : ${
        req.query.fullname || ""
      }`
    );

    res.json({
      total: data.count,

      page,

      pages: Math.ceil(
        data.count / limit
      ),

      data: data.rows
    });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};

//
// GET ALL CRIMINALS
//
exports.getCriminals =
  async (req, res) => {
    try {
      const criminals =
        await Criminal.findAll({
          include: [
            Crime,
            Commissariat
          ],

          order: [["id", "DESC"]]
        });

      res.json(criminals);
    } catch (error) {
      res.status(500).json({
        error: error.message
      });
    }
  };

//
// GET ONE CRIMINAL
//
exports.getCriminal =
  async (req, res) => {
    try {
      const criminal =
        await Criminal.findByPk(
          req.params.id,
          {
            include: [
              Crime,
              Commissariat
            ]
          }
        );

      if (!criminal) {
        return res.status(404).json({
          message:
            "Criminel introuvable"
        });
      }

      await logActivity(
        req.user.id,
        "VIEW_CRIMINAL",
        `Consultation criminel ${criminal.fullname}`
      );

      res.json(criminal);
    } catch (error) {
      res.status(500).json({
        error: error.message
      });
    }
  };

//
// FILTER BY CRIME
//
exports.filterByCrime =
  async (req, res) => {
    try {
      const criminals =
        await Criminal.findAll({
          include: [
            {
              model: Crime,
              where: {
                id:
                  req.params.crimeId
              }
            }
          ]
        });

      res.json(criminals);
    } catch (error) {
      res.status(500).json({
        error: error.message
      });
    }
  };

//
// FILTER BY COMMISSARIAT
//
exports.filterByCommissariat =
  async (req, res) => {
    try {
      const criminals =
        await Criminal.findAll({
          where: {
            CommissariatId:
              req.params
                .commissariatId
          },

          include: [Crime]
        });

      res.json(criminals);
    } catch (error) {
      res.status(500).json({
        error: error.message
      });
    }
  };

//
// STATISTICS
//
exports.statistics =
  async (req, res) => {
    try {
      const totalCriminals =
        await Criminal.count();

      const totalCrimes =
        await Crime.count();

      const totalCommissariats =
        await Commissariat.count();

      res.json({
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

//
// RECENT SEARCH LOGS
//
exports.myLogs = async (
  req,
  res
) => {
  try {
    const logs =
      await ActivityLog.findAll({
        where: {
          UserId: req.user.id
        },

        order: [["id", "DESC"]]
      });

    res.json(logs);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};