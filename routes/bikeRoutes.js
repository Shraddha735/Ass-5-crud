const express = require("express");
const router = express.Router();

const { createBike,
    getAllBikes,
    getBikeById,
    updateBike,
    deleteBike,
    updateBikeByBikeId,
    deleteBikeByBikeId,
} = require("../controllers/bikeController");

// CREATE
router.post("/", createBike);

// READ
router.get("/", getAllBikes);
router.get("/:id", getBikeById);

// UPDATE
router.put("/:id", updateBike);

// UPDATE by bikeId
router.put("/by-bikeId/:bikeId", updateBikeByBikeId);

// DELETE
router.delete("/:id", deleteBike);

// DELETE by bikeId
router.delete("/by-bikeId/:bikeId", deleteBikeByBikeId);



module.exports = router;