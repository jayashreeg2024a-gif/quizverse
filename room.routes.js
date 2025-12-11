const express = require("express");
const router = express.Router();
const { authMiddleware } = require("../middleware/auth");

// Create a room
router.post("/create", authMiddleware, (req, res) => {
  const roomId = Math.random().toString(36).substring(2, 8).toUpperCase();

  res.json({
    message: "Room created successfully",
    roomId
  });
});

module.exports = router;
