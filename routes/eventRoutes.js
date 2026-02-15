const express = require("express");
const router = express.Router();
const { createEvent, getEvents } = require("../controllers/eventController");
const { protect } = require("../middleware/authMiddleware");

router.route("/")
  .post(protect, createEvent)   // create event (login required)
  .get(getEvents);              // view events (public)

module.exports = router;
