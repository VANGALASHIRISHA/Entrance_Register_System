const Entry = require("../models/Entry"); 


// CREATE
exports.createEntry = async (req, res) => {
  try {
    const entry = new Entry(req.body);
    await entry.save();
    res.json(entry);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET
exports.getEntries = async (req, res) => {
  const data = await Entry.find();
  res.json(data);
};

// CHECKOUT
exports.checkout = async (req, res) => {
  const entry = await Entry.findById(req.params.id);

  if (!entry) return res.status(404).json({ msg: "Not found" });

  entry.checkout = new Date().toISOString();
  entry.status = "out";

  await entry.save();
  res.json(entry);
};
