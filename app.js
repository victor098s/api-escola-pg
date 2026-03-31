require("dotenv").config();
const express = require("express");
const app = express();
app.use(express.json());
const cursoRoutes = require("./src/routes/cursoRoutes");
const turmasRoutes = require("./src/routes/turmasRoutes");
const alunosRoutes = require("./src/routes/alunosRoutes");
const alunoCompleto = require("./src/routes/alunoCompletoRoutes");

const port = process.env.PORT || 3000;

app.use("/", cursoRoutes);
app.use("/", turmasRoutes);
app.use("/", alunosRoutes);
app.use("/", alunoCompleto);

app.listen(port, () => {
  console.log(`🚀 Servidor rodando em: http://localhost:${port}`);
});
