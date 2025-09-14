const mongoose = require("mongoose");

const planetSchema = new mongoose.Schema({
  name: String,
  isReadyToEat: Boolean,
});

module.exports = mongoose.model("Planet", planetSchema);