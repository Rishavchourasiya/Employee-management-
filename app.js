const express = require('express');
const app = express();
require("./db/connection.js")
require('dotenv').config();
const Signup = require("./Model/Signup.js");
const cors = require("cors");
const Add = require("./Model/Add.js");
app.use(express.json());
app.use(cors());
const PORT = process.env.PORT || 2004;

app.get("/", (req, res) => {
  res.send("About page");
});
app.post("/signup", (req, res) => {
  const { name, email, age, pass } = req.body;
  const data = {
    name,
    email,
    age,
    pass,
  };
  Signup.findOne({ email: email }).then((user) => {
    if (user) {
      res.json("existed user");
    } else {
      Signup.insertMany([data])
        .then((user) => res.json("submit"))
        .catch((e) => res.json(e));
    }
  });
});
app.post("/signin",async (req, res) => {
  const { username, password } = req.body;

  await Signup.findOne({ email: username })
    .then(async (user) => {
      if (user) {
        const match = await bcrypt.compare(password, user.pass)

        if (username === user.email && match) {
          res.json("login success")
        }
        else {
          res.json("login failed")
        }
      }
      else {
        res.json("login failed")
      }
    })
    .catch((e) =>res.json(e))
})
app.post("/Adddata", (req, res) => {

const { id, name, email, age, city, salary } = req.body;
const data = {
  id,
  name,
  email,
  age,
  city,
  salary,
};
Add.findOne({id:id}).then((user) => {
  if (user) {
    res.json("existed user");
  } else {
    Add.insertMany([data])
      .then((user) => res.json("submit"))
      .catch((e) => res.json(e));
  }
});
});
app.get("/home", async (req, res) => {
  await Add.find()
    .then((user) => res.json(user))
    .catch((e) => res.json(e));
});
app.post("/edit/:id", (req, res) => {
  const id = req.params.id;
  const { name, age, email, city, salary } = req.body;
  Add.updateOne(
    {
      _id: id,
    },
    {
      $set: {
        name: name,
        age: age,
        email: email,
        city: city,
        salary: salary,
      },
    }
  )
    .then(() => res.json("updated"))
    .catch((e) => res.json(e));
});
app.post("/delete", (req, res) => {
  const { id } = req.body;
  Add.deleteOne({ id: id })
    .then(() => res.json("deleted"))
    .catch((e) => res.json(e));
});
app.listen(PORT, () => {
  console.log(`server run at:http://localhost:${PORT}`);
});



