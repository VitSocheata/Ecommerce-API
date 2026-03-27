// services សិក្សាលើ logic
const productModel = require("../models/productModel");

const getAll = async () => {
  let rows = await productModel.getAll();
  return rows;
};

const getByID = async (id) => {
  let rows = await productModel.getByID(id);
  return rows;
};

const createProduct = async (body) => {
  const result = await productModel.createProduct(body);
  const row = await productModel.getByID(result);
  return row;
};

const updateProduct = async(id,body) => {
  const row = await productModel.getByID(id);
   if (row.length === 0) {
      throw new Error('No product Found');
    }

    await productModel.updateProduct(id,body);

    // ៣. ទាញយកទិន្នន័យដែលទើបតែ Update រួចមកវិញ
  const updatedData = await productModel.getByID(id);
  
  return updatedData[0]; // បញ្ជូន Object ទិន្នន័យថ្មីទៅ Controller

}

const deleteProduct = async (id) => {
  // check product id
  let check_id = await productModel.getByID(id);
  if (check_id.length === 0) {
    throw new Error("No Product to delete");
  }
  // check exit
  let existProduct = await productModel.checkExistProduct(id);
  if (existProduct.length > 0) {
    throw new Error(
      "Cannot this product because it is already used in an order",
    );
  }
  // delete
  await productModel.deleteProduct();
};

module.exports = {
  getAll,
  getByID,
  deleteProduct,
  createProduct,
  updateProduct
};
