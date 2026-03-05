const express = require("express");

const router = express.Router();

const productsController = require("../controllers/productsController");


// Obtener todos los productos
router.get("/products", productsController.getProducts);


// Obtener producto por id
router.get("/products/:id", productsController.getProductById);


// Crear producto
router.post("/products", productsController.createProduct);


module.exports = router;