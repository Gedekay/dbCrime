const {
  Criminal,
  Crime,
  CriminalCrime,
  Commissariat
} = require("../models");

const {
  logActivity
} = require("../utils/logger");

const {
  smartSearch
} = require("../utils/searchUtils");

//
// CREATE CRIMINAL
//
exports.createCriminal =
  async (req, res) => {
    try {
      const criminal =
        await Criminal.create({
          fullname:
            req.body.fullname,

          description:
            req.body.description,

          address:
            req.body.address,

          photo_criminal:
            req.files
              ?.photo_criminal?.[0]
              ?.filename,

          photo_proof:
            JSON.stringify(
              req.files?.photo_proof?.map(
                (f) => f.filename
              )
            ),

          CommissariatId:
            req.user.id
        });

      //
      // Ajouter crimes
      //
      if (req.body.crimes) {
        const crimes = JSON.parse(
          req.body.crimes
        );

        for (const crimeId of crimes) {
          await criminal.addCrime(
            crimeId
          );
        }
      }

      await logActivity(
        req.user.id,
        "CREATE_CRIMINAL",
        `Ajout criminel ${criminal.fullname}`
      );

      res.json({
        message:
          "Criminel créé",
        criminal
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
      const page =
        parseInt(req.query.page) ||
        1;

      const limit =
        parseInt(req.query.limit) ||
        10;

      const offset =
        (page - 1) * limit;

      const data =
        await Criminal.findAndCountAll({
          where: {
            CommissariatId:
              req.user.id
          },

          include: [Crime],

          limit,
          offset
        });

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
// GET ONE CRIMINAL
//
exports.getCriminal =
  async (req, res) => {
    try {
      const criminal =
        await Criminal.findOne({
          where: {
            id: req.params.id,
            CommissariatId:
              req.user.id
          },

          include: [Crime]
        });

      if (!criminal) {
        return res.status(404).json({
          message:
            "Criminel introuvable"
        });
      }

      res.json(criminal);
    } catch (error) {
      res.status(500).json({
        error: error.message
      });
    }
  };

//
// UPDATE CRIMINAL
//
exports.updateCriminal =
  async (req, res) => {
    try {
      const criminal =
        await Criminal.findOne({
          where: {
            id: req.params.id,
            CommissariatId:
              req.user.id
          }
        });

      if (!criminal) {
        return res.status(404).json({
          message:
            "Criminel introuvable"
        });
      }

      await criminal.update({
        fullname:
          req.body.fullname ||
          criminal.fullname,

        description:
          req.body.description ||
          criminal.description,

        address:
          req.body.address ||
          criminal.address
      });

      //
      // Nouvelle photo criminel
      //
      if (
        req.files?.photo_criminal?.[0]
      ) {
        criminal.photo_criminal =
          req.files
            .photo_criminal[0]
            .filename;
      }

      //
      // Ajouter nouvelles preuves
      //
      if (req.files?.photo_proof) {
        const oldProofs =
          JSON.parse(
            criminal.photo_proof ||
              "[]"
          );

        const newProofs =
          req.files.photo_proof.map(
            (f) => f.filename
          );

        criminal.photo_proof =
          JSON.stringify([
            ...oldProofs,
            ...newProofs
          ]);
      }

      await criminal.save();

      await logActivity(
        req.user.id,
        "UPDATE_CRIMINAL",
        `Modification criminel ${criminal.fullname}`
      );

      res.json({
        message:
          "Criminel modifié",
        criminal
      });
    } catch (error) {
      res.status(500).json({
        error: error.message
      });
    }
  };

//
// DELETE CRIMINAL
//
exports.deleteCriminal =
  async (req, res) => {
    try {
      const criminal =
        await Criminal.findOne({
          where: {
            id: req.params.id,
            CommissariatId:
              req.user.id
          }
        });

      if (!criminal) {
        return res.status(404).json({
          message:
            "Criminel introuvable"
        });
      }

      await criminal.destroy();

      await logActivity(
        req.user.id,
        "DELETE_CRIMINAL",
        `Suppression criminel ${criminal.fullname}`
      );

      res.json({
        message:
          "Criminel supprimé"
      });
    } catch (error) {
      res.status(500).json({
        error: error.message
      });
    }
  };

//
// ADD CRIME TO CRIMINAL
//
exports.addCrime = async (
  req,
  res
) => {
    try {
      const criminal =
        await Criminal.findOne({
          where: {
            id: req.params.id,
            CommissariatId:
              req.user.id
          }
        });

      if (!criminal) {
        return res.status(404).json({
          message:
            "Criminel introuvable"
        });
      }

      await criminal.addCrime(
        req.body.crimeId,
        {
          through: {
            description:
              req.body.description
          }
        }
      );

      await logActivity(
        req.user.id,
        "ADD_CRIME",
        `Ajout crime au criminel ${criminal.fullname}`
      );

      res.json({
        message:
          "Crime ajouté"
      });
    } catch (error) {
      res.status(500).json({
        error: error.message
      });
    }
  };

//
// SEARCH CRIMINALS
//
exports.searchCriminals =
  async (req, res) => {
    try {
      const criminals =
        await Criminal.findAll({
          where: {
            ...smartSearch(
              req.query.fullname
            ),

            CommissariatId:
              req.user.id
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
        await Criminal.count({
          where: {
            CommissariatId:
              req.user.id
          }
        });

      const totalCrimes =
        await CriminalCrime.count();

      res.json({
        totalCriminals,
        totalCrimes
      });
    } catch (error) {
      res.status(500).json({
        error: error.message
      });
    }
  };