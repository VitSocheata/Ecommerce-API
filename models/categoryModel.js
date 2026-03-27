const pool = require("../config/db");

const getAll = async () => {
  let [rows] = await pool.query("select * from categories");
  return rows;
};

const createCategory = async (body) => {
  let sql = "insert into categories (name) values (?)";
  let data = [body.name];
  const [result] = await pool.query(sql, data);
  const [row] = await pool.query("select * from categories where id = ?", [
    result.insertId,
  ]);
  return row;
};

const getById = async (id) => {
  let [row] = await pool.query("select * from categories where id = ? ", [id]);
  return row;
};

const updateCategory = async (id, body) => {
  let sql = "update categories set name = ? where id = ?";
  let data = [body.name, id];
  let [result] = await pool.query(sql, data);
  return result;
};

const checkExistCategory = async (category_id) => {
  let [rows] = await pool.query(
    "select category_id from products where category_id = ?",
    [category_id],
  );

  return rows;
};

const deleteCategory = async (id) => {
 await pool.query("delete from categories where id = ?", [id]);
  
};
module.exports = {
  getAll,
  createCategory,
  getById,
  updateCategory,
  checkExistCategory,
  deleteCategory,
};
