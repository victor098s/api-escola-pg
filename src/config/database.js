const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

pool.connect((erro, client, release) => {
  if (erro) {
    console.error(`❌Erro ao se conectar ao PostGreSQL`, erro);
  } else {
    console.log("✅ Conectado com sucesso ao PostGreSQL.");
  }
  release();
});

module.exports = pool