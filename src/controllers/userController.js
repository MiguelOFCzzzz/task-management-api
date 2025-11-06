const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
require("dotenv").config();

exports.createUser = async (req, res) => {
  const { nome, email, senha, role } = req.body;
  const password_hash = await bcrypt.hash(senha, 8);
  const user = await User.create({ nome, email, password_hash, role });
  res.json(user);
};

exports.listUsers = async (req, res) => {
  const users = await User.findAll({ attributes: { exclude: ["password_hash"] } });
  res.json(users);
};

exports.login = async (req, res) => {
  const { email, senha } = req.body;
  const user = await User.findOne({ where: { email } });
  if (!user || !(await bcrypt.compare(senha, user.password_hash))) {
    return res.status(401).json({ error: "Credenciais inválidas" });
  }
  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });
  res.json({ token });
};
