const mongoose = require('mongoose');


const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: String,
    price: { type: Number, required: true },
    images: [String],
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    subcategory: String,
    stock: { type: Number, default: 9999 }
}, { timestamps: true });


module.exports = mongoose.model('Product', ProductSchema);