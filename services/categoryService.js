const categoryModel = require("../models/categoryModel");

const getAll = async () => {
  let rows = await categoryModel.getAll();
  return rows;
};

const createCategory = async (body) => {
  let row = await categoryModel.createCategory(body);
  return row;
};

const getById = async (id) => {
  let row = await categoryModel.getById(id);
  return row;
};

const updateCategory = async (id, body) => {
  const row = await categoryModel.getById(id);
  if (row.length === 0) {
      throw new Error('No category Found');
    }
  await categoryModel.updateCategory(id, body);

  let updateData = await categoryModel.getById(id);
  return updateData[0];
};

const deleteCategory = async (id) => {
    //check id
    let check_id = await categoryModel.getById(id);
    if(check_id.length === 0){
        throw new Error('No category fount');
    }

    //check exist
    let existCategory = await categoryModel.checkExistCategory(id);
    if(existCategory.length > 0){
        throw new Error('Cannot delete this category because it is already used in an order')
    }

    await categoryModel.deleteCategory();
}

module.exports = {
  getAll,
  createCategory,
  getById,
  updateCategory,
  deleteCategory
};
