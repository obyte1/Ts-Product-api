const express = require('express');
const mongoose = require('mongoose');
const Product = require('./Models/ProductSchema');


const app = express();

const port = 3000;

mongoose.connect('mongodb://localhost:27017/TS_PRODUCT_APP').then(() => {
  console.log('Connected to MongoDB');
}).catch((err) => {
  console.error('Failed to connect to MongoDB', err);
});

app.use(express.json());


//create a product
app.post('/api/products', auth, async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

//get all products
app.get('/api/products', async (req, res) => {
    try { 
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

//get a single product by id
app.get('/api/products/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }   
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }   
});

//update a product by id
app.put('/api/products/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }   
        res.status(200).json(product);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

//delete a product by id
app.delete('/api/products/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }   
        res.status(200).json(product);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
}); 