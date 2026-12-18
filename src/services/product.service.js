import fs from 'fs/promises';
import mongoose from 'mongoose';
import Product from '../models/product.model.js';

async function removeUploadedFile(file) {
    if (!file || !file.path) return;
    try {
        await fs.unlink(file.path);
    } catch (error) {
        console.error('removeUploadedFile error:', error);
    }
}

export async function createProduct(data, file) {
    try {
        const { name, price, description } = data;

        if (isNaN(Number(price)) || Number(price) < 10) {
            const error = new Error('Price must be at least 10');
            error.statusCode = 400;
            throw error;
        }

        if (!file) {
            const error = new Error('Product image is required');
            error.statusCode = 400;
            throw error;
        }

        const product = await Product.create({
            name,
            price,
            description,
            imagePath: file.filename,
        });
        return product;
    } catch (error) {
        console.error('createProduct error:', error);
        await removeUploadedFile(file);
        throw error;
    }
}

export async function getActiveProducts() {
    try {
        const products = await Product.find({ isActive: true }).lean();
        return products;
    } catch (error) {
        console.error('getActiveProducts error:', error);
        throw error;
    }
}

export async function deactivateProduct(productId) {
    try {
        if (!mongoose.isValidObjectId(productId)) {
            const error = new Error('Invalid product id');
            error.statusCode = 400;
            throw error;
        }

        const product = await Product.findByIdAndUpdate(
            productId,
            { isActive: false },
            { new: true, runValidators: true }
        ).lean();

        if (!product) {
            const error = new Error('Product not found');
            error.statusCode = 404;
            throw error;
        }

        return product;
    } catch (error) {
        console.error('deactivateProduct error:', error);
        throw error;
    }
}
