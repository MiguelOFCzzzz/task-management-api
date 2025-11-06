const express = require("express");
const app = express();
const sequelize = require("./config/database");

// Middleware para ler JSON
app.use(express.json());

// ✅ Rota base só para teste
app.get("/", (req, res) => {
  res.send("✅ API de Gerenciamento de Tarefas está rodando!");
});

// Rotas principais
app.use("/users", require("./routes/userRoutes"));
app.use("/projects", require("./routes/projectRoutes"));
app.use("/tasks", require("./routes/taskRoutes"));

// Sincronizar banco e exibir status
sequelize.sync({ alter: true })
  .then(() => console.log("📦 Banco de dados sincronizado com sucesso!"))
  .catch((err) => console.error("❌ Erro ao conectar no banco:", err));

module.exports = app;
