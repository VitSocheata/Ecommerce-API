const categoryService = require("../services/categoryService");

//get
const getCategorys = async (req, res) => {
  try {
    let rows = await categoryService.getAll();

    res.status(200).json({
      result: true,
      msg: "Get all category successfully",
      data: rows,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      result: false,
      msg: "Internal Server Error",
    });
  }
};

//create
const createCategory = async (req, res) => {
  try {
    let row = await categoryService.createCategory(req.body);

    return res.json({
      result: true,
      msg: "Create Category Successfully",
      data: row[0],
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      result: false,
      msg: "Internal Server Error",
    });
  }
};

//update
const updateCategory = async (req, res) => {
  try {
    const id = req.params.id;
    const body = req.body;
    let row = await categoryService.updateCategory(id, body);

    return res.json({
      result: true,
      msg: "Update Category Successfully",
      data: row,
    });
  } catch (error) {
    console.log(error);
    return res.json({
      result: false,
      msg: "Internal Server Error",
    });
  }
};

//delete
const deleteCategory = async (req, res) => {
  try {
    let id = req.params.id;
    let row = await categoryService.deleteCategory(id);

    return res.json({
      result: true,
      msg: "Delete Category Successfully",
    });
  } catch (error) {
    console.log(error);
    return res.json({
      result: false,
      msg: error.message,
    });
  }
};

module.exports = {
  getCategorys,
  createCategory,
  updateCategory,
  deleteCategory,
};
