const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const auth = require("../middlewares/authMiddleware");
const role = require("../middlewares/roleMiddleware");

// Criar primeiro usuário (sem login)
router.post("/", userController.createUser);

// Login
router.post("/login", userController.login);

// Apenas ADMIN
router.get("/", auth, role("ADMIN"), userController.listUsers);

module.exports = router;
