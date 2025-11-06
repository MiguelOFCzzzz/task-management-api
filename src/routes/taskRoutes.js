const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController");
const auth = require("../middlewares/authMiddleware");
const role = require("../middlewares/roleMiddleware");

// Funcionário
router.get("/my", auth, role("FUNCIONARIO"), taskController.listMyTasks);
router.patch("/:id/complete", auth, role("FUNCIONARIO"), taskController.completeTask);

// Gerente
router.get("/projects/:id/tasks", auth, role("GERENTE"), taskController.listProjectTasks);
router.post("/", auth, role("GERENTE"), taskController.createTask);

module.exports = router;
