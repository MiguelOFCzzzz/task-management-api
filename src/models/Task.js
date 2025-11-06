const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Project = require("./Project");
const User = require("./User");

const Task = sequelize.define("Task", {
  descricao: DataTypes.STRING,
  status: { type: DataTypes.ENUM("PENDENTE", "CONCLUIDA"), defaultValue: "PENDENTE" },
});

Task.belongsTo(Project, { foreignKey: "id_projeto", as: "projeto" });
Project.hasMany(Task, { foreignKey: "id_projeto", as: "tarefas" });

Task.belongsTo(User, { foreignKey: "id_funcionario", as: "funcionario" });
User.hasMany(Task, { foreignKey: "id_funcionario", as: "tarefas" });

module.exports = Task;
