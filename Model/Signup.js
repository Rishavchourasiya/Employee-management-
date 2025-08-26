const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
  name: "String",
  email: "String",
  age: "String",
  pass: "String",
});
const Signup = mongoose.model("Signup", userSchema);

module.exports = Signup;