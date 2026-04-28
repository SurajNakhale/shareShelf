import mongoose from "mongoose";
const ObjectId = mongoose.Schema.Types.ObjectId

let category = ["produce", "dairy", "meat", "pantry", "frozen", "other"];
let status = ["fresh", "expiring-soon", "expired", "used", "wasted"];


const itemSchema = new mongoose.Schema({
    name: {type: String},
    addedby: {type: ObjectId, ref: "User"},
    householdId: {type: ObjectId, ref: "Household"},
    category: {type: String, enum: category, required: true},
    quantity: {type: Number, default: 1},
    Status: {type: String, enum: status, required: true},
    expiryDate: {type: Date, required: true}
}, {timestamps: true});

export const Item = mongoose.model("Item", itemSchema);