const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Event = require("../models/Event");

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected for Seeding"))
  .catch(err => console.log(err));

const events = [
  {
    name: "React Workshop",
    organizer: "Bellcorp",
    location: "Hyderabad",
    date: new Date("2026-03-10T10:00:00"),
    description: "Hands-on ReactJS workshop for beginners",
    capacity: 50,
    availableSeats: 50,
    category: "Tech"
  },
  {
    name: "AI & ML Conference",
    organizer: "TechWorld",
    location: "Bangalore",
    date: new Date("2026-03-18T09:30:00"),
    description: "Conference discussing latest AI innovations",
    capacity: 120,
    availableSeats: 120,
    category: "AI"
  },
  {
    name: "Startup Meetup",
    organizer: "Startup Hub",
    location: "Chennai",
    date: new Date("2026-03-22T05:00:00"),
    description: "Networking for entrepreneurs and founders",
    capacity: 80,
    availableSeats: 80,
    category: "Business"
  },
  {
    name: "NodeJS Bootcamp",
    organizer: "CodeAcademy",
    location: "Hyderabad",
    date: new Date("2026-04-05T11:00:00"),
    description: "Backend development using NodeJS & Express",
    capacity: 60,
    availableSeats: 60,
    category: "Tech"
  },
  {
    name: "Hackathon 2026",
    organizer: "Google Dev Club",
    location: "Delhi",
    date: new Date("2026-04-15T09:00:00"),
    description: "24 hour coding competition",
    capacity: 200,
    availableSeats: 200,
    category: "Coding"
  },
  {
    name: "UI/UX Design Masterclass",
    organizer: "DesignPro",
    location: "Mumbai",
    date: new Date("2026-03-28T02:00:00"),
    description: "Learn Figma & design principles",
    capacity: 40,
    availableSeats: 40,
    category: "Design"
  }
];

const seedData = async () => {
  try {
    await Event.deleteMany();  // Clear old invalid data
    await Event.insertMany(events);
    console.log("Events Seeded Successfully 🌱");
    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

seedData();
