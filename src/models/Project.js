const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const User = require("./User");

const Project = sequelize.define("Project", {
  nome: DataTypes.STRING,
});

Project.belongsTo(User, { foreignKey: "id_gerente", as: "gerente" });
User.hasMany(Project, { foreignKey: "id_gerente", as: "projetos" });

module.exports = Project;
