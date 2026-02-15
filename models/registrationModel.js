const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    name: {
      type: String,
      default: "Test User",
    },
    email: {
      type: String,
      default: "test@gmail.com",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Registration", registrationSchema);
