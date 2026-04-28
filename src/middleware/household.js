import { Household } from "../models/household.js";

export const householdMiddleware = async (req, res, next) => {
    const userId = req.userId;

    try{
        const household = await Household.findOne({members: userId});

        if(!household){
            return res.json({
                message: "does not exists"
            })
        }

        req.householdId = household._id;
        next();

    }
    catch(err){
        return res.json({
            message: "server error"
        })
    }
}