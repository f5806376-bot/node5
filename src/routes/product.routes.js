
import express from 'express';
import upload from '../middlewares/upload.middleware.js';
import productController from '../controllers/product.controller.js';

const router = express.Router();

router.post(
    '/',
    upload.single('image'),
    productController.createProduct
);

router.get(
    '/',
    productController.getActiveProducts
);

router.patch(
    '/:id/deactivate',
    productController.deactivateProduct
);

export default router;
