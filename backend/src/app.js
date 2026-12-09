
const express = require("express");
const cors = require("cors");

const app = express();

// Importação das rotas
const alunosRoutes = require("./routes/alunos");
const fiadosRoutes = require("./routes/fiados");
const pagamentosRoutes = require("./routes/pagamentos");

// Configurações gerais
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

// Verificação da API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "API funcionando",
  });
});

// Rotas de alunos
app.use("/api/alunos", alunosRoutes);

// Rotas de fiados
app.use("/api/fiados", fiadosRoutes);

// Rotas de pagamentos
app.use("/api/pagamentos", pagamentosRoutes);

// Tratamento de erros
app.use((error, req, res, next) => {
  console.error("Erro na API:", error);

  res.status(500).json({
    error: "Erro interno do servidor.",
  });
});

// Rotas não encontradas
app.use((req, res) => {
  res.status(404).json({
    error: "Rota não encontrada",
  });
});

module.exports = app;
