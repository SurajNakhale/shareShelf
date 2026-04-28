import mongoose from "mongoose";
import { db_url } from "../config.js";


const connectDB = async () => {
    try{
        await  mongoose.connect(db_url);
        console.log("mongodb connected");
    }
    catch(err){
        console.log(err);
    }
}

export default connectDB;