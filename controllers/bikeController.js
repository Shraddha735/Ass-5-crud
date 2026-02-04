const Bike = require("../models/Bike");

//CREATE : Add new E-Bike
const createBike = async (req, res) => {
    try {
        const bike = new Bike(req.body);
        const savedBike = await bike.save();

        res.status(201).json({
            success: true,
            message: "E-Bike added successfully",
            data: savedBike,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


// READ : Get all E-Bikes
const getAllBikes = async (req, res) => {
    try {
        const bikes = await Bike.find();

        res.status(200).json({
            success: true,
            count: bikes.length,
            data: bikes,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


// READ : Get single E-Bike by ID
const getBikeById = async (req, res) => {
    try {
        const bike = await Bike.findById(req.params.id);

        if(!bike) {
            return res.status(404).json({
                success: false,
                message: "E-Bike not found",
            });
        }

        res.status(200).json({
            success: true,
            data: bike,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


// UPDATE: Update E-Bike details
const updateBike = async (req, res) => {
    try {
        const bike = await Bike.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!bike) {
            return res.status(404).json({
                success: false,
                message: "E-Bike not found",
            });
        }
        
        res.status(200).json({
            success: true,
            message: "E-Bike updated successfully",
            data: bike,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const updateBikeByBikeId = async (req, res) => {
    try {
        const bike = await Bike.findOneAndUpdate(
            { bikeId: req.params.bikeId },
            req.body,
            { new: true, runValidators: true }
        );

        if (!bike) {
            return res.status(404).json({
                success: false,
                message: "E-Bike not found with this bikeId",
            });
        }

        res.status(200).json({
            success: true,
            message: "E-Bike updated successfully",
            data: bike,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


// DELETE: Remove E-Bike
const deleteBike = async (req, res) => {
    try {
        const bike = await Bike.findByIdAndDelete(req.params.id);

        if (!bike) {
            return res.status(404).json({
                success: false,
                message: "E-Bike not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "E-Bike deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const deleteBikeByBikeId = async (req, res) => {
    try {
        const bike = await Bike.findOneAndDelete({ 
            bikeId: req.params.bikeId,
        });

        if(!bike) {
            return res.status(404).json({
                success: false,
                message: "E-Bike not found with this bikeId",
            });
        }

        res.status(200).json({
            success: true,
            message: "E-Bike deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};    

module.exports = {
    createBike,
    getAllBikes,
    getBikeById,
    updateBike,
    deleteBike,
    updateBikeByBikeId,
    deleteBikeByBikeId,
};


