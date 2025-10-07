const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const verifyToken = require('../middleware/verifyToken');
const isAdmin = require('../middleware/isAdmin');
const adminController = require('../Controllers/AdminController');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '..', 'uploads')),
  filename: (req, file, cb) =>
    cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '-')),
});
const upload = multer({ storage });


router.get('/users', verifyToken, isAdmin, adminController.getAllUsers);
router.delete('/users/:id', verifyToken, isAdmin, adminController.deleteUser);


router.post('/categories', verifyToken, isAdmin, adminController.createCategory);
router.put('/categories/:id', verifyToken, isAdmin, adminController.updateCategory);
router.delete('/categories/:id', verifyToken, isAdmin, adminController.deleteCategory);
router.post('/categories/:id/subcategories', verifyToken, isAdmin, adminController.addSubcategory);
router.delete('/categories/:id/subcategories/:subId', verifyToken, isAdmin, adminController.deleteSubcategory);


router.post('/products', verifyToken, isAdmin, upload.single('image'), adminController.createProduct);
router.put('/products/:id', verifyToken, isAdmin, upload.single('image'), adminController.updateProduct);
router.delete('/products/:id', verifyToken, isAdmin, adminController.deleteProduct);

module.exports = router;
