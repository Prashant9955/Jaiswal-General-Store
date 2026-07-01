const Order = require("../models/Order");

// ─── POST /api/orders  (Place new order) ─────────────────────────────────────
const placeOrder = async (req, res) => {
  const { items, shippingAddress, totalAmount } = req.body;

  try {
    if (!items || items.length === 0) {
      return res.status(400).json({ message: "No items in order" });
    }

    const order = await Order.create({
      user: req.user._id,   // from protect middleware
      items,
      shippingAddress,
      totalAmount,
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── GET /api/orders/my  (Get current user's orders) ─────────────────────────
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .sort({ createdAt: -1 })  // newest first
      .populate("items.product", "name image"); // join product details

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── GET /api/orders  (Admin: all orders) ────────────────────────────────────
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .sort({ createdAt: -1 })
      .populate("user", "name email"); // join user details

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── PUT /api/orders/:id/status  (Admin: update order status) ────────────────
const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { placeOrder, getMyOrders, getAllOrders, updateOrderStatus };
