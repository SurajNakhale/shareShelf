import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../../config.js";

export const authMiddleware = (req, res, next) => {
    const header = req.headers.authorization;
    const token = header.split(" ")[1];

    if (!header) {
        return res.status(401).json({
            message: "No token provided"
        });
    }

    try{
        const decoded = jwt.verify(token, JWT_SECRET);
        req.userId = decoded.userId;
        next();
    }
    catch(err){
        console.log(err.message);
        return res.json({
            message: "invalid or expired token",
        })
        
    }
}

