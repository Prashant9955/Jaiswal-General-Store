const express = require("express");
const router = express.Router();
const { placeOrder, getMyOrders, getAllOrders, updateOrderStatus } = require("../controllers/orderController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// All order routes require login
router.post("/",       protect, placeOrder);
router.get("/my",      protect, getMyOrders);

// Admin only
router.get("/",              protect, adminOnly, getAllOrders);
router.put("/:id/status",    protect, adminOnly, updateOrderStatus);

module.exports = router;
