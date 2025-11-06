const Project = require("../models/Project");

exports.createProject = async (req, res) => {
  const { nome, id_gerente } = req.body;
  const project = await Project.create({ nome, id_gerente });
  res.json(project);
};
