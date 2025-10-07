const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifyToken');
const cartController = require('../Controllers/CartController');

router.post('/add', verifyToken, cartController.addItem);
router.post('/update', verifyToken, cartController.updateItem);
router.post('/remove', verifyToken, cartController.removeItem);
router.get('/', verifyToken, cartController.getCart);

module.exports = router;
