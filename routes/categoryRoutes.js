const express = require("express");

const categoryController = require('../controller/categoryController');

const router = express.Router();

//GET ALL CATEGORY
router.get("/categorys",categoryController.getCategorys );

//Create Category
router.post("/category", categoryController.createCategory);

//Update
router.put("/category/:id",categoryController.updateCategory );

//Delete
router.delete("/category/:id",categoryController.deleteCategory );

module.exports = router;
