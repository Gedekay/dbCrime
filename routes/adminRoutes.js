const router =
  require("express").Router();

const auth = require(
  "../middlewares/authMiddleware"
);

const role = require(
  "../middlewares/roleMiddleware"
);

const admin =
  require("../controllers/adminController");

router.use(auth, role("admin"));

//
// COMMISSARIAT
//
router.post(
  "/commissariat",
  admin.createCommissariat
);

router.get(
  "/commissariats",
  admin.getCommissariats
);

router.put(
  "/commissariat/:id",
  admin.updateCommissariat
);

//
// OBSERVATEUR
//
router.post(
  "/observateur",
  admin.createObservateur
);

//
// CRIMES
//
router.post(
  "/crime",
  admin.createCrime
);

router.get(
  "/crimes",
  admin.getCrimes
);

//
// USERS
//
router.get(
  "/users",
  admin.getUsers
);

//
// BLOCK / UNBLOCK
//
router.put(
  "/block/:id",
  admin.blockUser
);

router.put(
  "/unblock/:id",
  admin.unblockUser
);

//
// STATISTICS
//
router.get(
  "/statistics",
  admin.statistics
);

//
// LOGS
//
router.get(
  "/logs",
  admin.getLogs
);

router.get(
  "/observateurs",
  admin.getObservateurs
);

router.put(
  "/observateur/:id",
  admin.updateObservateur
);

router.delete(
  "/observateur/:id",
  admin.deleteObservateur
);

module.exports = router;