const mongoose = require("mongoose");

const CarSchema = new mongoose.Schema(
  {
    plateID: { type: String, required: true, unique: true },
    nickName: { type: String, required: true },
    userId: { type: String, required: true },
    phone: { type: String, required: true },
    type: { type: String, default: "sedan" },
    modelNumber: { type: String, default: "generic" },
    hardwareId: { type: String, unique: true, required: true },

    // --- LIVE STATUS ---
    // Keep these flat for the "All Cars" dashboard (fast reads)
    latitude: { type: Number, default: null },
    longitude: { type: Number, default: null },
    locationUpdatedAt: { type: Date, default: null },

    // --- ACCIDENT SUMMARY ---
    // Instead of storing EVERY detail here, just store the 5 most recent
    // This keeps the "Car" document small and fast.
    recentAccidents: [
      {
        latitude: Number,
        longitude: Number,
        gForce: Number, // Added this so you know how bad the crash was
        timestamp: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true },
);

CarSchema.index({ plateID: 1 });
CarSchema.index({ userId: 1 });

const Car = mongoose.model("Car", CarSchema);
module.exports = Car;
