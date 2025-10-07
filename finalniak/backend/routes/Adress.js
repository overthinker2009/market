const express = require('express');
const router = express.Router();
const addressController = require('../Controllers/AdressController');
const verifyToken = require('../middleware/verifyToken');


router.post('/address', verifyToken, addressController.createAddress);
router.get('/address', verifyToken, addressController.getAddresses);

module.exports = router;
