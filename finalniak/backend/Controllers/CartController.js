const User = require('../models/User');

exports.addItem = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const { productId, qty } = req.body;
    const existing = user.cart.find(c => c.product.toString() === productId);
    if (existing) {
      existing.qty += qty || 1;
    } else {
      user.cart.push({ product: productId, qty: qty || 1 });
    }
    await user.save();
    await user.populate('cart.product');
    res.json(user.cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateItem = async (req, res) => {
  try {
    const { productId, qty } = req.body;
    const user = await User.findById(req.user.id);
    const item = user.cart.find(c => c.product.toString() === productId);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    const newQty = item.qty + qty;
    if (newQty <= 0) {
      user.cart = user.cart.filter(c => c.product.toString() !== productId);
    } else {
      item.qty = newQty;
    }
    await user.save();
    await user.populate('cart.product');
    res.json(user.cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.removeItem = async (req, res) => {
  try {
    const { productId } = req.body;
    const user = await User.findById(req.user.id);
    user.cart = user.cart.filter(c => c.product.toString() !== productId);
    await user.save();
    await user.populate('cart.product');
    res.json(user.cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCart = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('cart.product');
    res.json(user.cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
