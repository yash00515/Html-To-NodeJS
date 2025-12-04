const express = require("express");
const router = express.Router();
const adminController = require("../controllers/AdminController");

router.get("/", adminController.getAdmins);
router.post("/create", adminController.createAdmin);

module.exports = router;
