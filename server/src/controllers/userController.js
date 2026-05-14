const User = require("../models/User");

const createUser = async (req, res) => {
  try {
    const { name, phone } = req.body;

    if (!name || !phone) {
      return res.status(400).json({ message: "Name and phone are required" });
    }

    const user = await User.create({ name, phone });

    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: "Failed to create user" });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ created_at: -1 });

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Failed to get users" });
  }
};

module.exports = {
  createUser,
  getUsers,
};