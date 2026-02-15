const express = require("express");
const router = express.Router();
const Event = require("../models/event");
const Registration = require("../models/registrationModel");

router.post("/:eventId", async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (event.availableSeats <= 0) {
      return res.status(400).json({ message: "Event is full" });
    }

    // Duplicate check (NOW inside async function ✅)
    const existingRegistration = await Registration.findOne({
      event: req.params.eventId,
      email: req.body.email,
    });

    if (existingRegistration) {
      return res.status(400).json({ message: "Already registered" });
    }

    const registration = await Registration.create({
      event: req.params.eventId,
      name: req.body.name,
      email: req.body.email,
    });

    event.availableSeats -= 1;
    await event.save();

    res.status(201).json({
      message: "Successfully registered",
      registration,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
