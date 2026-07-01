const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name:        { type: String, required: true, trim: true },
    name_hi:     { type: String, required: true, trim: true },
    description: { type: String, required: true },
    description_hi: { type: String, required: true },
    price:       { type: Number, required: true, min: 0 },
    category:    {
      type: String,
      required: true,
      enum: ["Fruits", "Vegetables", "Dairy", "Bakery", "Beverages", "Snacks", "Meat", "Frozen"],
    },
    category_hi:    {
      type: String,
      required: true,
      enum: ["फल", "सब्जियां", "डेयरी", "बेकरी", "पेय पदार्थ", "स्नैक्स", "मांस", "जमे हुए"],
    },
    image:       { type: String, required: true },   // URL to product image
    stock:       { type: Number, default: 100, min: 0 },
    unit:        { type: String, default: "kg" },    // kg, piece, litre, etc.
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
