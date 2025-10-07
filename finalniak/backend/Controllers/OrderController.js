const Stripe = require("stripe");
const User = require("../models/User");
const Order = require("../models/Order");
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY); 

exports.checkout = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate("cart.product");
    if (!user.cart || user.cart.length === 0) {
      return res.status(400).json({ message: "Cart empty" });
    }


    const lineItems = user.cart.map((c) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: c.product.name,
        },
        unit_amount: Math.round(c.product.price * 100), 
      },
      quantity: c.qty,
      
    }));


const session = await stripe.checkout.sessions.create({
  payment_method_types: ["card"],
  mode: "payment",
  line_items: lineItems,
  success_url: "http://localhost:5173/success",
  cancel_url: "http://localhost:5173/cart",
  metadata: { userId: user._id.toString() },
});

res.json({ url: session.url }); 

    res.json({ sessionId: session.id });

  } catch (err) {
    console.error("Stripe Checkout Error:", err);
    res.status(500).json({ message: err.message });
  }
};
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).populate("cart.product");
    res.json(orders);
  } catch (err) {
    console.error("Get Orders Error:", err);
    res.status(500).json({ message: err.message });
  }
};
