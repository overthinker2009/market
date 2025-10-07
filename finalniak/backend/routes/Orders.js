const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifyToken');
const orderController = require('../Controllers/OrderController');

router.post('/checkout', verifyToken, orderController.checkout);
router.get('/', verifyToken, orderController.getOrders);

module.exports = router;
