const Task = require("../models/Task");
const Project = require("../models/Project");

// FUNCIONÁRIO: listar minhas tarefas
exports.listMyTasks = async (req, res) => {
  const tasks = await Task.findAll({ where: { id_funcionario: req.user.id } });
  res.json(tasks);
};

// FUNCIONÁRIO: concluir tarefa
exports.completeTask = async (req, res) => {
  const task = await Task.findByPk(req.params.id);
  if (!task || task.id_funcionario !== req.user.id)
    return res.status(403).json({ error: "Tarefa não pertence ao usuário" });

  task.status = "CONCLUIDA";
  await task.save();
  res.json(task);
};

// GERENTE: listar tarefas de um projeto
exports.listProjectTasks = async (req, res) => {
  const { id } = req.params;
  const project = await Project.findByPk(id);
  if (!project || project.id_gerente !== req.user.id)
    return res.status(403).json({ error: "Acesso negado ao projeto" });

  const tasks = await Task.findAll({ where: { id_projeto: id } });
  res.json(tasks);
};

// GERENTE: criar nova tarefa
exports.createTask = async (req, res) => {
  const { descricao, id_projeto, id_funcionario } = req.body;
  const project = await Project.findByPk(id_projeto);
  if (!project || project.id_gerente !== req.user.id)
    return res.status(403).json({ error: "Você não gerencia este projeto" });

  const task = await Task.create({ descricao, id_projeto, id_funcionario });
  res.json(task);
};
