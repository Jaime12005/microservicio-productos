const db = require("../config/db");

// Obtener todos los productos
const getAllProducts = (callback) => {
    const sql = "SELECT * FROM products";

    db.query(sql, callback);
};

// Obtener producto por ID
const getProductById = (id, callback) => {
    const sql = "SELECT * FROM products WHERE id = ?";

    db.query(sql, [id], callback);
};

// Crear producto
const createProduct = (product, callback) => {
    const sql = `INSERT INTO products (name, description, price, quantity) VALUES (?, ?, ?, ?)`;


    db.query(sql, [
product.name,
product.description,
product.price,
product.quantity
],
callback
);

};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct
};