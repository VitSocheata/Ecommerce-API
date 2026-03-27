//controller hadle only request
const productService = require("../services/productServices");

const getProducts = async (req, res) => {
  try {
    let rows = await productService.getAll(); //សម្រាប់បញ្ចូន queryទៅកាន់ database

    res.status(200).json({
      result: true,
      msg: "Get all products successfully",
      data: rows,
      // data : rows[0] បើមិនចង់ប្រើចឹង use destructuring [rows] when call just call rows
      //rows[0] == [rows] destructuring
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      result: false,
      msg: "Internal Server error",
    });
  }
};

const createProduct = async (req, res) => {
  try {
    let row = await productService.createProduct(req.body);

    res.json({
      result: true,
      mgs: "Create Product successfully",
      data: row,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      result: false,
      msg: "Internal Server error",
    });
  }
};

const updateProducts = async (req, res) => {
  try {
    const id = req.params.id; 
    const body = req.body;
    let updateData = await productService.updateProduct(id, body);
    

    res.json({
      result: true,
      msg: "Update Product Successfully",
      data: updateData,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      result: false,
      msg: "Internal Server error",
    });
  }
};

const deleteProduct = async (req, res) => {
  try {
    await productService.deleteProduct(req.params.id);

    res.json({
      result: true,
      msg: "Delete Product Successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      result: false,
      msg: error.message,
    });
  }
};

const getProduct = async (req, res) => {
  const id = req.params.id;
  const [ProductId] = await pool.query(
    "select * from products where id = ?",
    id,
  );
  if (ProductId.length === 0) {
    return res.status(404).json({
      result: false,
      msg: "Product not found",
    });
  }

  res.json({
    result: true,
    msg: "Get Product by id successfully",
    data: ProductId,
  });
};
module.exports = {
  getProducts,
  createProduct,
  updateProducts,
  deleteProduct,
  getProduct,
};
