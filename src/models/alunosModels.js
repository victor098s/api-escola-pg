const pool = require("../config/database");

async function listarTodos() {
  const result = await pool.query("SELECT * FROM alunos");
  return result.rows;
}

async function buscarPorRM(rm) {
  const sql = "SELECT * FROM alunos where rm = $1";
  const result = await pool.query(sql, [rm]);
  return result.rows[0];
}

async function criar(dados) {
  const { nome, email, telefone, rg, turma_id } = dados;
  const sql = `INSERT INTO alunos(nome, email, telefone, rg, turma_id) values 
    ($1, $2, $3, $4, $5) RETURNING *`;
  const result = await pool.query(sql, [nome, email, telefone, rg, turma_id]);
  return result.rows[0];
}

async function atualizar(rm, dados) {
  const { nome, email, telefone, rg, turma_id } = dados;

  const sql = `UPDATE alunos SET nome = $1, email= $2, telefone = $3, rg=$4, turma_id= $5  where rm= $6 RETURNING *`;
  const result = await pool.query(sql, [
    nome,
    email,
    telefone,
    rg,
    turma_id,
    rm,
  ]);
  return result.rows[0];
}

async function deletar(rm) {
  const sql = `DELETE FROM alunos where rm = $1 RETURNING *`;
  const result = await pool.query(sql, [rm]);
  return result.rows[0];
}

module.exports = { listarTodos, buscarPorRM, criar, atualizar, deletar };
