const productModel = require("../models/productModel");

// Obtener todos los productos
const getProducts = (req, res) => {

    productModel.getAllProducts((err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Error al obtener productos"
            });
        }

        res.json(results);
    });

};

// Obtener producto por ID
const getProductById = (req, res) => {

    const id = req.params.id;

    productModel.getProductById(id, (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Error al obtener producto"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Producto no encontrado"
            });
        }

        res.json(results[0]);

    });

};

// Crear producto
const createProduct = (req, res) => {

    const product = req.body;

    productModel.createProduct(product, (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Error al crear producto"
            });
        }

        res.status(201).json({
            message: "Producto creado correctamente",
            productId: result.insertId
        });

    });

};

module.exports = {
    getProducts,
    getProductById,
    createProduct
};