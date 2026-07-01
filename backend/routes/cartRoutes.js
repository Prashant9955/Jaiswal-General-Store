const express = require("express");
const router = express.Router();

// Cart is managed in React Context (localStorage) on the frontend.
// This route file is a placeholder for future server-side cart features.
router.get("/", (req, res) => {
  res.json({ message: "Cart is managed client-side via React Context" });
});

module.exports = router;
