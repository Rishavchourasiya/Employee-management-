const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
  name: "String",
  id : "String",
  city:"string",
  age: "String",
  salary: "String",
});
const Add = mongoose.model("Add", userSchema);

module.exports = Add;