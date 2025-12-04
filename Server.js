 const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const bodyParser = require("body-parser");
const methodOverride = require("method-override");
let port =3000;

 const logger = require("./middleware/Logger");

 const customerRoutes = require("./routes/customerRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

 app.use(logger);
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static("public"));

 app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));

 app.use("/customer", customerRoutes);
app.use("/admin", adminRoutes);

 app.get("/", (req, res) => {
  res.render("layout");
});

 
mongoose
  .connect("mongodb://127.0.0.1:27017/htmlToNodeDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.listen(3000, () => {
  console.log(`Server started at http://localhost:${port}`);
});

 