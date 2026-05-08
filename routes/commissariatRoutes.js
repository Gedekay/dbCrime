const router =
  require("express").Router();

const auth = require(
  "../middlewares/authMiddleware"
);

const role = require(
  "../middlewares/roleMiddleware"
);

const upload = require(
  "../middlewares/uploadMiddleware"
);

const commissariat =
  require("../controllers/commissariatController");

router.use(
  auth,
  role("commissariat")
);

//
// CREATE CRIMINAL
//
router.post(
  "/criminal",
  upload.fields([
    {
      name: "photo_criminal",
      maxCount: 1
    },
    {
      name: "photo_proof",
      maxCount: 10
    }
  ]),
  commissariat.createCriminal
);

//
// GET ALL CRIMINALS
//
router.get(
  "/criminals",
  commissariat.getCriminals
);

//
// GET ONE CRIMINAL
//
router.get(
  "/criminal/:id",
  commissariat.getCriminal
);

//
// UPDATE CRIMINAL
//
router.put(
  "/criminal/:id",
  upload.fields([
    {
      name: "photo_criminal",
      maxCount: 1
    },
    {
      name: "photo_proof",
      maxCount: 10
    }
  ]),
  commissariat.updateCriminal
);

//
// DELETE CRIMINAL
//
router.delete(
  "/criminal/:id",
  commissariat.deleteCriminal
);

//
// ADD CRIME
//
router.post(
  "/criminal/:id/crime",
  commissariat.addCrime
);

//
// SEARCH
//
router.get(
  "/search",
  commissariat.searchCriminals
);

//
// STATISTICS
//
router.get(
  "/statistics",
  commissariat.statistics
);

module.exports = router;