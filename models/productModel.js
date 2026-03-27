//models សិក្សាលើ connection
const pool = require("../config/db");

const getAll = async () => {
  let [rows] = await pool.query("select * from products");

  return rows;
};

const getByID = async (id) => {
  let [rows] = await pool.query("select * from products where id = ?", [id]);

  return rows;
};

const createProduct = async (body) => {
  let arr = [body.name, body.category_id, body.description, body.price];

  let [result] = await pool.query(
    "insert into products (name,category_id,description,price) values (?,?,?,?)",
    arr,
  );

  return result.insertId;
};

const updateProduct = async (id, body) => {
  let { name, category_id, description, price } = body;
  let [result] = await pool.query(
    `update products set name = ? , category_id = ? , description = ? , price = ?  where id = ?`,
    [name, category_id, description, price, id],
  );
  console.log(result);

  return result;
};

const checkExistProduct = async (product_id) => {
  let [rows] = await pool.query(
    "select product_id from order_items where product_id = ?",
    [product_id],
  );

  return rows;
};

const deleteProduct = async (id) => {
  await pool.query("delete from products where id = ?", [id]);
};

module.exports = {
  getAll,
  getByID,
  checkExistProduct,
  deleteProduct,
  createProduct,
  updateProduct,
};
