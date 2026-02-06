const fs = require('fs');
const express = require('express');
const app = express();
const PORT = 8080;

// middleware para trabajar con data JSON
app.use(express.json());

const path = require('path');

const { readJSON, saveJSON } = require('../helpers/helper.js');

const cartsPath = path.join(__dirname, '../json/carts.json');
const productsPath = path.join(__dirname, '../json/products.json');

const products = readJSON(productsPath);
//const carts    = readJSON(cartsPath);

// Debe listar todos los productos de la base de datos.
app.get('/api/products', (req, res) => { 
    res.json(products)
});

// Debe traer solo el producto con el id proporcionado.
app.get('/api/products/:pid', (req, res) => {
    const { pid } = req.params;
    const product = products.find( p => p.id === parseInt(pid) );

    res.json(product);
});

// Agrega un nuevo producto
app.post('/api/products', (req, res) => {
    const {
        title, 
        description, 
        code, 
        price, 
        status, 
        stock, 
        category,
        thumbnails
    } = req.body;

    const addProduct = {
        id: products.length + 1, 
        title, 
        description, 
        code, 
        price, 
        status, 
        stock, 
        category, 
        thumbnails
    }

    products.push(addProduct);

    saveJSON(productsPath, products);
    
    res.status(201).json(addProduct);
});

// Actualizar producto 
app.put('/api/products/:pid', (req, res) => {
    const {pid} = req.params;
    const {
        title, 
        description, 
        code, 
        price, 
        status, 
        stock, 
        category,
        thumbnails
    } = req.body;

    const products = readJSON(productsPath);
    
    const product = products.find( p => p.id === parseInt(pid));
    if (!product) return res.status(404).json({ mensaje: "Producto no encontrado" });
    
    // Actualizar producto
        product.title       = title || product.title;
        product.description = description || product.description;
        product.code        = code || product.code;
        product.price       = price || product.price;
        product.status      = status || product.status;
        product.stock       = stock || product.stock;
        product.category    = category || product.category;
        product.thumbnails  = thumbnails || product.thumbnails;

    saveJSON(productsPath, products);
    
    res.json(product);
});

// Eliminar el producto con el pid indicado.
app.delete('/api/products/:pid', (req, res) => {
    const { pid } = req.params;
    
    let products = readJSON(productsPath);

    const initialLength = products.length;

    products = products.filter(p => p.id !== Number(pid));
    
    if (products.length === initialLength) {
        return res.status(404).json({ mensaje: "Producto no encontrado" });
    }

    saveJSON(productsPath, products);

    res.json({ mensaje: "Producto eliminado" });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});
