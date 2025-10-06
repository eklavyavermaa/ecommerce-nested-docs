const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('./models/product');

const run = async () => {
    try {
        // 1. Connect to the database
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Successfully connected to MongoDB! 🚀\n');

        // 2. Clear existing data
        await Product.deleteMany({});
        console.log('Cleared existing product data.\n');

        // 3. Insert sample product documents
        const sampleProducts = [
            {
                name: 'Classic T-Shirt',
                price: 25.00,
                category: 'Apparel',
                variants: [
                    { color: 'Black', size: 'M', stock: 100 },
                    { color: 'White', size: 'L', stock: 75 },
                    { color: 'Blue', size: 'M', stock: 50 }
                ]
            },
            {
                name: 'Running Shoes',
                price: 80.00,
                category: 'Footwear',
                variants: [
                    { color: 'Red', size: '10', stock: 20 },
                    { color: 'Gray', size: '9', stock: 35 }
                ]
            },
            {
                name: 'Denim Jeans',
                price: 60.00,
                category: 'Apparel',
                variants: [
                    { color: 'Blue', size: '32', stock: 40 },
                    { color: 'Black', size: '34', stock: 30 }
                ]
            }
        ];
        await Product.insertMany(sampleProducts);
        console.log('Sample products inserted successfully!\n');
        console.log('--- RUNNING QUERIES ---\n');

        // --- QUERY 1: Retrieve all products ---
        console.log('1. All Products:');
        const allProducts = await Product.find({});
        console.log(JSON.stringify(allProducts, null, 2), '\n');

        // --- QUERY 2: Filter products by category ('Apparel') ---
        console.log("2. Products in 'Apparel' category:");
        const apparelProducts = await Product.find({ category: 'Apparel' });
        console.log(JSON.stringify(apparelProducts, null, 2), '\n');

        // --- QUERY 3: Project specific variant details ---
        // Find products with a blue variant and show only the product name and the matching variant.
        console.log("3. Projecting details for 'Blue' variants:");
        const blueVariantProducts = await Product.find(
            { 'variants.color': 'Blue' }, // Query condition to find docs with a blue variant
            { name: 1, variants: { $elemMatch: { color: 'Blue' } }, _id: 0 } // Projection
        );
        console.log(JSON.stringify(blueVariantProducts, null, 2), '\n');

    } catch (error) {
        console.error('An error occurred:', error);
    } finally {
        // 4. Disconnect from the database
        await mongoose.disconnect();
        console.log('Disconnected from MongoDB.');
    }
};

run();
