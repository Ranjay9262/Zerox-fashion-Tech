const express = require("express");
const { protect } = require("../middleware/authmiddleware");
const { admin } = require("../middleware/adminMiddleware");
const { getAdminStats } = require("../controllers/analyticsController.js");

const router = express.Router();

router.get("/", protect, admin, getAdminStats);


module.exports = router;