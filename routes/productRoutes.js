const express = require('express');

const router = express.Router();// convert file to routes

const productController = require('../controller/productController')


//GET
router.get("/products", productController.getProducts);

//Create
router.post("/product",productController.createProduct );

//Update
router.put("/product/:id",productController.updateProducts);

//DELETE
router.delete("/product/:id", productController.deleteProduct);

//GET ALL PRODUCT BY ID
router.get("/product/:id",productController.getProduct );


module.exports = router;