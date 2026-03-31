const pool = require("../config/database");

async function listarTodos() {
  const result = await pool.query("SELECT * FROM turmas");
  return result.rows;
}

async function buscarPorId(id) {
  const sql = "SELECT * FROM turmas where id_t= $1";
  const result = await pool.query(sql, [id]);
  return result.rows[0];
}

async function criar(dados) {
  const { nome_turma, qtd_alunos, curso_id } = dados;
  const sql = `INSERT INTO turmas(nome_turma, qtd_alunos, curso_id) values 
    ($1, $2, $3) RETURNING *`;
  const result = await pool.query(sql, [nome_turma, qtd_alunos, curso_id]);
  return result.rows[0];
}

async function atualizar(id, dados) {
  const { nome_turma, qtd_alunos, curso_id } = dados;

  const sql = `UPDATE turmas SET nome_turma = $1, qtd_alunos= $2, curso_id = $3  where id_t= $4 RETURNING *`;
  const result = await pool.query(sql, [nome_turma, qtd_alunos, curso_id, id]);
  return result.rows[0];
}

async function deletar(id) {
  const sql = `DELETE FROM turmas where id_t = $1 RETURNING *`;
  const result = await pool.query(sql, [id]);
  return result.rows[0];
}

module.exports = { listarTodos, buscarPorId, criar, atualizar, deletar };
