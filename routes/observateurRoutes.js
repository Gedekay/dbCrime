const router =
  require("express").Router();

const auth = require(
  "../middlewares/authMiddleware"
);

const role = require(
  "../middlewares/roleMiddleware"
);

const observateur =
  require("../controllers/observateurController");

router.use(
  auth,
  role("observateur", "admin")
);


router.get(
  "/search",
  observateur.search
);


router.get(
  "/criminals",
  observateur.getCriminals
);


router.get(
  "/criminal/:id",
  observateur.getCriminal
);


router.get(
  "/crime/:crimeId",
  observateur.filterByCrime
);


router.get(
  "/commissariat/:commissariatId",
  observateur.filterByCommissariat
);


router.get(
  "/statistics",
  observateur.statistics
);


router.get(
  "/logs",
  observateur.myLogs
);

module.exports = router;