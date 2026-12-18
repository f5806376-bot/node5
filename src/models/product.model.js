
import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true,
        min: [0.01, 'Price must be greater than 0']
    },

    description: {
        type: String
    },

    imagePath: {
        type: String
    },

    isActive: {
        type: Boolean,
        default: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

export default mongoose.model('Product', productSchema);
