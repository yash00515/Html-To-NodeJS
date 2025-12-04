 const Customer = require("../models/Customer");

exports.getCustomers = async (req, res) => {
  const customers = await Customer.find();
  res.render("customer", { customers });
};

exports.createCustomer = async (req, res) => {
  const { name, email, phone } = req.body;
  await Customer.create({ name, email, phone });
  res.redirect("/customer");
};
