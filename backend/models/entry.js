const mongoose = require("mongoose");

const entrySchema = new mongoose.Schema({
  name: String,
  phone: String,     // ✔ Phone Number
  aadhar: String,
  reason: String,
  checkin: String,
  checkout: String,
  status: String
});

module.exports = mongoose.model("Entry", entrySchema);
