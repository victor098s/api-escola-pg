const pool = require("../config/database");

async function listarTodos() {
  const result = await pool.query("SELECT * FROM cursos");
  return result.rows;
}

async function buscarPorId(id) {
  const sql = "SELECT * FROM cursos where id_c = $1";
  const result = await pool.query(sql, [id]);
  return result.rows[0];
}

async function criar(dados) {
  const { nome_curso, data_abertura, coordenador } = dados;
  const sql = `INSERT INTO cursos(nome_curso, data_abertura, coordenador) values 
    ($1, $2, $3) RETURNING *`;
  const result = await pool.query(sql, [
    nome_curso,
    data_abertura,
    coordenador,
  ]);
  return result.rows[0];
}

async function atualizar(id, dados) {
  const { nome_curso, data_abertura, coordenador } = dados;

  const sql = `UPDATE cursos SET nome_curso = $1, data_abertura= $2, coordenador = $3  where id_c= $4 RETURNING *`;
  const result = await pool.query(sql, [
    nome_curso,
    data_abertura,
    coordenador,
    id,
  ]);
  return result.rows[0];
}

async function deletar(id) {
  const sql = `DELETE FROM cursos where id_c = $1 RETURNING *`;
  const result = await pool.query(sql, [id]);
  return result.rows[0];
}

module.exports = { listarTodos, buscarPorId, criar, atualizar, deletar };
