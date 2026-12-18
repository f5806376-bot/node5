
import * as productService from '../services/product.service.js';

const createProduct = async (req, res) => {
    try {
        const product = await productService.createProduct(
            req.body,
            req.file
        );

        res.status(201).json({
            message: 'Product created successfully',
            product
        });

    } catch (error) {
        const statusCode = error.statusCode ||
            (error.name === 'ValidationError' ? 400 : 500);

        res.status(statusCode).json({
            message: error.message
        });
    }
};

const getActiveProducts = async (req, res) => {
    try {
        const products = await productService.getActiveProducts();

        res.status(200).json({
            products
        });

    } catch (error) {
        res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};

const deactivateProduct = async (req, res) => {
    try {
        const product = await productService.deactivateProduct(
            req.params.id
        );

        res.status(200).json({
            message: 'Product deactivated successfully',
            product
        });

    } catch (error) {
        res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};

export default {
    createProduct,
    getActiveProducts,
    deactivateProduct
};
