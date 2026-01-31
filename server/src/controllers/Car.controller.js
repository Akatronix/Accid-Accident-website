const Car = require("../models/Car.model");

async function HardwareUpdate(req, res) {
  // Now extracting hardwareId instead of plateID
  const { hardwareId, latitude, longitude, gForce } = req.body;

  // 1. Basic Validation
  if (!hardwareId || latitude === undefined || longitude === undefined) {
    return res.status(400).json({
      error: "Missing required fields: hardwareId, latitude, or longitude",
    });
  }

  try {
    // 2. Atomic Update: Find by hardwareId instead of plateID
    const updatedCar = await Car.findOneAndUpdate(
      { hardwareId: hardwareId },
      {
        $set: {
          latitude: latitude,
          longitude: longitude,
          locationUpdatedAt: new Date(),
        },
        $push: {
          recentAccidents: {
            $each: [
              {
                latitude: latitude,
                longitude: longitude,
                gForce: gForce || 0,
                timestamp: new Date(),
              },
            ],
            $position: 0,
            $slice: 100,
          },
        },
      },
      { new: true },
    ).select("-recentAccidents");

    if (!updatedCar) {
      return res
        .status(404)
        .json({ error: "Device not registered to any vehicle" });
    }

    res
      .status(200)
      .json({ message: "Hardware telemetry updated", car: updatedCar });
  } catch (error) {
    console.error("Hardware Update Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
}
// POST: Create/Register a new car
async function createCar(req, res) {
  const userId = req.user.id; // From VerifyToken middleware
  try {
    const { plateID, nickName, phone, type, modelNumber, hardwareId } =
      req.body;

    // 1. Validation: Ensure required fields are present
    if (!plateID || !nickName || !userId || !phone || !hardwareId) {
      return res.status(400).json({
        message:
          "Missing required fields. Please provide plateID, nickName, userId, hardwareId and phone.",
      });
    }

    // 2. Check if the plateID is already registered (Plate IDs must be unique)
    const existingCar = await Car.findOne({ plateID });
    const existingHardware = await Car.findOne({ hardwareId });
    if (existingCar || existingHardware) {
      return res.status(400).json({
        message:
          "A vehicle with this Plate ID or Hardware ID is already registered.",
      });
    }

    // 3. Create the new car instance
    const newCar = new Car({
      plateID,
      nickName,
      userId,
      phone,
      type: type || "sedan",
      modelNumber: modelNumber || "generic",
      hardwareId,
    });

    // 4. Save to MongoDB Atlas
    const savedCar = await newCar.save();

    res.status(201).json({
      message: "Vehicle registered successfully",
      car: savedCar,
    });
  } catch (error) {
    console.error("Registration Error:", error);
    res
      .status(500)
      .json({ message: "Server error during vehicle registration" });
  }
}

async function getUserCars(req, res) {
  const userId = req.user.id;

  // 1. Validation
  if (!userId) {
    return res.status(400).json({ error: "User ID is required" });
  }

  try {
    // 2. Fetch all cars matching the userId
    // We sort by 'updatedAt' -1 so the most recently active cars appear first

    const cars = await Car.find({ userId: userId }, "-recentAccidents").sort({
      updatedAt: -1,
    });

    // 3. Handle empty results
    if (cars.length === 0) {
      return res.status(200).json({
        message: "No vehicles found for this user",
        cars: [],
      });
    }

    // 4. Send the list of cars
    res.status(200).json({
      count: cars.length,
      cars: cars,
    });
  } catch (error) {
    console.error("Fetch User Cars Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
}

async function getAccidentHistory(req, res) {
  const { id } = req.params;

  try {
    // .select("recentAccidents") tells MongoDB to only return that one field
    // We also include "-_id" if you don't want the ID returned again
    const carinfo = await Car.findById(id, "-recentAccidents");
    const carHistory = await Car.findById(id).select("recentAccidents");

    if (!carinfo || !carHistory) {
      return res.status(404).json({ error: "Vehicle record not found" });
    }

    // Return just the array of accidents
    res.status(200).json({
      carInfo: carinfo,
      recentAccidents: carHistory.recentAccidents,
    });
  } catch (error) {
    console.error("Fetch History Error:", error);
    // Check if the error is due to a malformed MongoDB ID
    if (error.kind === "ObjectId") {
      return res.status(400).json({ error: "Invalid Document ID format" });
    }
    res.status(500).json({ error: "Internal Server Error" });
  }
}

async function UpdateCar(req, res) {
  const userId = req.user.id;
  const carId = req.params.id; // Assuming the car ID is passed in the URL params

  try {
    const { plateID, nickName, phone, modelNumber, hardwareId } = req.body;

    // 1. Validation: Ensure required fields are present
    if (!plateID || !nickName || !userId || !phone || !hardwareId) {
      return res.status(400).json({
        message:
          "Missing required fields. Please provide plateID, nickName, userId, hardwareId and phone.",
      });
    }

    // 2. Check if the car exists
    const existingCar = await Car.findById(carId);
    if (!existingCar) {
      return res.status(404).json({
        message: "Vehicle not found.",
      });
    }

    // 3. Check if the user is the owner of the car
    if (existingCar.userId.toString() !== userId) {
      return res.status(403).json({
        message: "You do not have permission to update this vehicle.",
      });
    }

    // 4. Check if the new plateID or hardwareId is already used by another car
    if (plateID !== existingCar.plateID) {
      const plateIdExists = await Car.findOne({ plateID, _id: { $ne: carId } });
      if (plateIdExists) {
        return res.status(400).json({
          message: "A vehicle with this Plate ID is already registered.",
        });
      }
    }

    if (hardwareId !== existingCar.hardwareId) {
      const hardwareIdExists = await Car.findOne({
        hardwareId,
        _id: { $ne: carId },
      });
      if (hardwareIdExists) {
        return res.status(400).json({
          message: "A vehicle with this Hardware ID is already registered.",
        });
      }
    }

    // 5. Update the car with new values
    existingCar.plateID = plateID;
    existingCar.nickName = nickName;
    existingCar.phone = phone;
    existingCar.modelNumber = modelNumber || existingCar.modelNumber;
    existingCar.hardwareId = hardwareId;

    // 6. Save the updated car to MongoDB
    const updatedCar = await existingCar.save();

    res.status(200).json({
      message: "Vehicle updated successfully",
      car: updatedCar,
    });
  } catch (error) {
    console.error("Update Error:", error);
    res.status(500).json({ message: "Server error during vehicle update" });
  }
}

async function DeleteCar(req, res) {
  const userId = req.user.id;
  const carId = req.params.id;

  try {
    // 1. Check if the car exists
    const existingCar = await Car.findById(carId);
    if (!existingCar) {
      return res.status(404).json({
        message: "Vehicle not found.",
      });
    }

    // 2. Check if the user is the owner of the car
    if (existingCar.userId.toString() !== userId) {
      return res.status(403).json({
        message: "You do not have permission to delete this vehicle.",
      });
    }

    await Car.findByIdAndDelete(carId);

    res.status(200).json({
      message: "Vehicle deleted successfully",
      carId: carId,
    });
  } catch (error) {
    console.error("Delete Error:", error);
    res.status(500).json({
      message: "Server error during vehicle deletion",
    });
  }
}

module.exports = {
  createCar,
  HardwareUpdate,
  getUserCars,
  getAccidentHistory,
  UpdateCar,
  DeleteCar,
};
