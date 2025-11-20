//end points for users
const e = require("express");
const { usuario } = require("../models");

const getAllUsers = async (req, res) => {
  try {
    const users = await usuario.findAll();
    if (users === null || users.length > 0) {
      res.status(200).json(users);
    } else {
      res.status(404).json({
        status: "Query success",
        message: "No Existen usuarios en la Base de datos",
      });
    }
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error internal Server :c", error: error.message });
  }
};

const getUserById = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await usuario.findByPk(id);
    if (user) {
      res.status(200).json(user);
    } else {
      res.status(404).json({ error: "User not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Error retrieving user" });
  }
};

const createUser = async (req, res) => {
  try {
    const newUser = await usuario.create(req.body);
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ error: "Error creating user" });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
};
