import mongoose, { mongo } from "mongoose";


const userSchema = new mongoose.Schema({
    name: {type: String},
    email: {type: String},
    password: {type: String},
    household: {type: mongoose.Schema.Types.ObjectId, ref: "Household"}   
}, {timestamps: true});


export const User = mongoose.model("User", userSchema);

