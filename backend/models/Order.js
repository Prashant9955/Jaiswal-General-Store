const mongoose = require("mongoose");

// ─── Sub-schema for each item in the order ───────────────────────────────────
const orderItemSchema = new mongoose.Schema({
  product:  { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  name:     { type: String, required: true },
  image:    { type: String },
  price:    { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1 },
});

// ─── Main order schema ────────────────────────────────────────────────────────
const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    items: [orderItemSchema],

    shippingAddress: {
      street:  { type: String, required: true },
      city:    { type: String, required: true },
      pincode: { type: String, required: true },
      phone:   { type: String, required: true },
    },

    paymentMethod: { type: String, default: "Cash on Delivery" },

    totalAmount: { type: Number, required: true },

    status: {
      type: String,
      enum: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"],
      default: "Pending",
    },

    isPaid:     { type: Boolean, default: false },
    paidAt:     { type: Date },
    deliveredAt:{ type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
