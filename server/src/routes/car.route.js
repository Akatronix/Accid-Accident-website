const verifyToken = require("../middlewares/VerifyToken");
const verifyUser = require("../middlewares/VerifyUser");

const express = require("express");
const {
  createCar,
  HardwareUpdate,
  getUserCars,
  getAccidentHistory,
  UpdateCar,
  DeleteCar,
} = require("../controllers/Car.controller");

const router = express.Router();

router.post("/create", verifyToken, verifyUser, createCar);
router.put("/hardware", HardwareUpdate);
router.get("/getCars", verifyToken, verifyUser, getUserCars);
router.get("/getHistory/:id", verifyToken, verifyUser, getAccidentHistory);
router.put("/update/:id", verifyToken, verifyUser, UpdateCar);
router.delete("/delete/:id", verifyToken, verifyUser, DeleteCar);

module.exports = router;
