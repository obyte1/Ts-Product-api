const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Product name is required']
    },
    price: {
        type: Number,
        required: [true, 'Product price is required']
    },
    description: {
        type: String,
        required: false
    },

    createby: {
        type: String,
        required: [true, 'Creator name is required']
    },

    inStock: {
        type: Boolean,
        default: true
    },


},
{timestamps: true});

module.exports = mongoose.model('Product', productSchema);
