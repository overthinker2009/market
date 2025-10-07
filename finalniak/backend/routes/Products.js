const express = require('express');
const router = express.Router();
const productController = require('../Controllers/ProductController');

router.get('/', productController.getProducts);
router.get('/meta/categories/all', productController.getAllCategories);
router.get('/:id', productController.getProductById);

module.exports = router;
