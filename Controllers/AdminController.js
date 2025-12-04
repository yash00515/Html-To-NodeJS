 const Admin = require("../models/Admin");

exports.getAdmins = async (req, res) => {
  const admins = await Admin.find();
  res.render("admin", { admins });
};

exports.createAdmin = async (req, res) => {
  const { adminName, role } = req.body;
  await Admin.create({ adminName, role });
  res.redirect("/admin");
};
