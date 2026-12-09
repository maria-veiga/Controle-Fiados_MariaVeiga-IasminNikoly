
require("dotenv").config();

const app = require("./app");

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, "127.0.0.1", () => {
  console.log("-----------------------------------");
  console.log("Controle de Fiados iniciado!");
  console.log(`Servidor: http://127.0.0.1:${PORT}`);
  console.log(`API: http://127.0.0.1:${PORT}/api/health`);
  console.log("-----------------------------------");
});

server.on("error", (error) => {
  console.error("Erro ao iniciar o servidor:", error);
});
