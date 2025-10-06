const mongoose = require('mongoose');
const { Schema } = mongoose;

// Define the schema for a nested variant document
const variantSchema = new Schema({
    color: { type: String, required: true },
    size: { type: String, required: true },
    stock: { type: Number, required: true, min: 0 }
});

// Define the main product schema
const productSchema = new Schema({
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true, trim: true },
    variants: [variantSchema] // Array of nested variant documents
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);

module.exports = Product; 
