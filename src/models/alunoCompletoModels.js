const pool = require("../config/database");

async function listarView() {
  const result = await pool.query("SELECT * FROM aluno_completo ");
  return result.rows;
}

module.exports = {listarView};
