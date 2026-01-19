const router = require('express').Router();
const Product = require('../models/Product');

// GET ALL PRODUCTS
router.get('/', async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (err) {
        res.status(500).json(err);
    }
});

// ADD PRODUCT (For Admin/Seeding)
router.post('/', async (req, res) => {
    try {
        const newProduct = new Product(req.body);
        const savedProduct = await newProduct.save();
        res.status(200).json(savedProduct);
    } catch (err) {
        res.status(500).json(err);
    }
});

// SEED DB (Optional helper)
router.post('/seed', async (req, res) => {
    const seedProducts = [
        { name: 'Red Apple', price: 180, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&q=80&w=800' },
        { name: 'Green Apple', price: 240, image: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&q=80&w=800' },
        { name: 'Banana', price: 60, image: 'https://images.unsplash.com/photo-1571771894821-ad99b9939747?auto=format&fit=crop&q=80&w=800' },
        { name: 'Orange', price: 120, image: 'https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&q=80&w=800' },
        { name: 'Mango (Alphonso)', price: 450, image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=800' },
        { name: 'Watermelon', price: 90, image: 'https://images.unsplash.com/photo-1587049352846-4a222e783137?auto=format&fit=crop&q=80&w=800' },
        { name: 'Strawberry', price: 180, image: 'https://images.unsplash.com/photo-1464960139141-8df7455244ca?auto=format&fit=crop&q=80&w=800' },
        { name: 'Kiwi', price: 220, image: 'https://images.unsplash.com/photo-1585059895524-72359e061381?auto=format&fit=crop&q=80&w=800' },
        { name: 'Chiku (Sapodilla)', price: 80, image: 'https://images.unsplash.com/photo-1594916281723-d6a133a8904a?auto=format&fit=crop&q=80&w=800' },
        { name: 'Papaya', price: 70, image: 'https://images.unsplash.com/photo-1517282003299-fd99f1b3dabe?auto=format&fit=crop&q=80&w=800' },
        { name: 'Tender Coconut', price: 60, image: 'https://images.unsplash.com/photo-1543158181-e6f9f670c5b5?auto=format&fit=crop&q=80&w=800' },
        { name: 'Grapes', price: 250, image: 'https://images.unsplash.com/photo-1537640538966-79f369b41f8f?auto=format&fit=crop&q=80&w=800' },
    ];
    try {
        await Product.deleteMany({}); // Clear existing
        const products = await Product.insertMany(seedProducts);
        res.status(200).json(products);
    } catch (err) {
        res.status(500).json(err);
    }
});

// DELETE PRODUCT
router.delete('/:id', async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.status(200).json("Product has been deleted...");
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;
