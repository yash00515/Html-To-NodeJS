 const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema({
  adminName: String,
  role: String
});

module.exports = mongoose.model("Admin", adminSchema);
