// const mongoose = require("mongoose");

// const socketSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },
//     location: { type: String, required: true },
//     type: { type: String, required: true },

//     voltage: { type: String, default: "0.000000" },
//     current: { type: String, default: "0.000000" },
//     power:   { type: String, default: "0.000000" },
//     energy:  { type: String, default: "0.000000" },

//     switchStatus: { type: Boolean, default: false },
//     userID: { type: String, required: true },
//   },
//   { timestamps: true }
// );

// const Socket = mongoose.model("Socket", socketSchema);
// module.exports = Socket;

const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema(
  {
    // Vehicle Info
    carId: { type: String, required: true, unique: true }, // License plate or VIN
    name: { type: String, required: true }, // Display name
    userId: { type: String, required: true }, // Owner ID
    type: { type: String, default: "sedan" }, // sedan, suv, truck, etc.

    // Current Location (updated regularly by hardware)
    latitude: { type: Number, default: null },
    longitude: { type: Number, default: null },
    locationUpdatedAt: { type: Date, default: null },

    // Accident History (created by hardware when crash detected)
    accidents: [
      {
        latitude: { type: Number, required: true },
        longitude: { type: Number, required: true },
        timestamp: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true },
);

const Vehicle = mongoose.model("Vehicle", vehicleSchema);
module.exports = Vehicle;
