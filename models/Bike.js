const mongoose = require("mongoose");

const bikeSchema = new mongoose.Schema(
    {
        bikeId: {
            type: String,
            required: true,
            unique: true,
        },
        modelName: {
            type: String,
            required: true,
            trim: true,
        },
        batteryCapacity: {
            type: String,
            required: true,
        },
        price: {
            type: Number,
            required: true,
        },
        stock: {
            type: Number,
            required: true,
            min: 0,
        },
        image: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Bike", bikeSchema);