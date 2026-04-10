const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ CONNECT TO MONGODB
mongoose.connect("mongodb+srv://kgowrav43_db_user:i79Fwp24Wq44sT0K@cluster0.gwqdkpt.mongodb.net/formbuilder")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// ✅ IMPORT MODEL
const Form = require("./form");

// ✅ CREATE FORM
app.post("/create", async (req, res) => {
  const form = new Form(req.body);
  await form.save();
  res.json(form);
});

// ✅ GET FORM
app.get("/:id", async (req, res) => {
  const form = await Form.findById(req.params.id);
  res.json(form);
});

// ✅ SUBMIT RESPONSE
app.post("/:id/submit", async (req, res) => {
  console.log(req.body);
  res.json({ message: "Response saved" });
});

// ✅ START SERVER
app.listen(5000, () => console.log("Server running on port 5000"));