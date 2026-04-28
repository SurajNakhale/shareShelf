import mongoose from "mongoose";


const householdSchema = new mongoose.Schema({
    name: {type: String},
    inviteCode: {type: String, unique: true},
    members: [{type: mongoose.Schema.Types.ObjectId, ref: "User"}],
    wastescore: {type: Number}
}, {timestamps: true})

export const Household = mongoose.model("Household", householdSchema);