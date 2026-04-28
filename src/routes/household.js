import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { householdSchema } from "../types.js";
import { Household } from "../models/household.js";

const houseRouter = express.Router();

houseRouter.post("/", authMiddleware, async (req, res) => {
    const parsedData = householdSchema.safeParse(req.body);
    const userId = req.userId;

      if(!parsedData.success){
        return res.json({
            message: "invalid format!!"
        })
    }

    const hash = Math.random().toString(36).slice(2, 8)
    const { name } = parsedData.data;

    try{
        const household = await Household.findOne({ name, hash })

        if(household){
            return res.json({
                message: "household already exists!!!"
            })
        }

        const newhousehold = await Household.create({
            name,
            inviteCode: hash,
            members: userId
        })

        res.json({
            message: "new household created",
            inviteCode: newhousehold.inviteCode
        })
    }
    catch(err){
        return res.json({
            message: "server error",
            error: err.message
        })
    }
})

houseRouter.post("/join/:code", authMiddleware, async(req, res) => {
    const code = req.params.code;
    const userId = req.userId;

    try{
        const household = await Household.findOne({ inviteCode: code });

        if(!household){
            return res.json({
                message: "household does not exists"
            })
        }


        const updatedHousehold = await Household.findOneAndUpdate(
            { inviteCode: code }, 
            { $addToSet: {
                members: userId
                } 
            },
            { new: true }
        )

        res.json({
            message: "household join successfully",
            members: updatedHousehold.members.map(x => x)
        })

    }
    catch(err){
        return res.json({
            message: "server error",
            error: err.message
        })
    }
})


houseRouter.get("/me", authMiddleware, async(req, res) => {
    const userId = req.userId;

    try{
        const household = await Household.findOne({ members: userId });

        if(!household){
            return res.json({
                message: "no household exists"
            })
        }

        const result = {
            name: household.name,
            inviteCode: household.inviteCode,
            members: household.members.map(x => x),
            wastescore: household.wastescore
        }


        res.json(result)

    }
    catch(err){
        return res.json({
            message: "server error",
            error: err.message
        })
    }
})

//GET	/api/households/:id/members	Yes	List all members

houseRouter.get("/:id/members", authMiddleware, async(req, res) =>{
    const householdId = req.params.id;
    const userId = req.userId;

    try{
        const household = await Household.findById(householdId);

        if(!household){
            return res.json({
                message: "household does not exists"
            })
        }

        const memberslist = household.members.map(x => x);

        res.json({
            memberslist
        })
    }
    catch(err){
        return res.json({
            message: "server error",
            error: err.message
        })
    }

})

export default houseRouter;