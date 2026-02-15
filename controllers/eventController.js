const Event = require("../models/event");

// Get all events
exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find();

    // If no events found
    if (!events || events.length === 0) {
      return res.status(200).json([]);
    }

    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create event
exports.createEvent = async (req, res) => {
  try {
    const event = await Event.create({
      name: req.body.name,
      organizer: req.body.organizer,
      location: req.body.location,
      date: req.body.date,
      description: req.body.description,
      capacity: req.body.capacity,
      availableSeats: req.body.capacity, // auto-sync
      category: req.body.category,
    });

    res.status(201).json(event);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
