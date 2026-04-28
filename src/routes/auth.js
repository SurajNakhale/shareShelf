import express from "express";
import { User } from "../models/user.js";
import { SigninSchema, SignupSchema } from "../types.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { JWT_SECRET } from "../../config.js";


const authRouter = express.Router();

authRouter.post("/register", async (req, res) => {
    const parsedData = SignupSchema.safeParse(req.body);
    
    if(!parsedData.success){
        return res.json({
            message: "invalid format!!"
        })
    }
    const { name, email, password } = parsedData.data
    try{

        const user = await User.findOne({ email });
    
        if(user){
            return res.json({
                message: "user already exists!! signin"
            })
        }
    
    
        const hashPassword = await bcrypt.hash(password, 10);
    
        const newUser = await User.create({
            name,
            email,
            password: hashPassword
        })
    
        const token = jwt.sign(
            { userId: newUser._id },
             JWT_SECRET,
            {expiresIn: "7d"}
        );
    
        res.json({
            token: token,
            userId: newUser._id
        })
    }
    catch(err){
        return res.json({
            message: "server error",
            error: err.message
        })
    }

})

authRouter.post("/login", async (req, res) => {
    const parsedData = SigninSchema.safeParse(req.body);
    console.log(parsedData);
    if(!parsedData.success){
        return res.json({
            message: "invalid format!!"
        })
    }

    const { email, password } = parsedData.data;

    try{
        const user = await User.findOne({ email });

        if(!user){
            return res.json({
                message: "user does not exist! signupp"
            })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if(!isMatch){
            return res.json({
                message: "Invalid user"
            })
        }

        const token = jwt.sign({
            userId: user._id
        }, JWT_SECRET, {expiresIn: "7d"});

        res.json({
            token: token,
            userId: user._id
        })

    }
    catch(err){
        return res.json({
            message: "server error",
            error: err.message
        })
    }
    

})

export default authRouter;