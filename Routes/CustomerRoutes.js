const express = require("express");
const router = express.Router();
const customerController = require("../controllers/CustomerController");

router.get("/", customerController.getCustomers);
router.post("/create", customerController.createCustomer);

module.exports = router;
