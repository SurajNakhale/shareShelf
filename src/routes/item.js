import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { householdMiddleware } from "../middleware/household.js";
import { Item } from "../models/item.js";
import { itemSchema } from "../types.js";

const itemRouter = express.Router();

itemRouter.get("/", authMiddleware, householdMiddleware, async(req,res) => {
    const { status, category } = req.query;
    const userId = req.userId;
    const householdId = req.householdId

    try{
        const items = await Item.find({householdId: householdId});

        const itemsList = items.filter(x => {
            if(x.status == status && x.category == category){
                let item = {
                    name: x.name,
                    quantity: x.quantity,
                    category: x.category,
                    status: x.status,
                    addedby: x.addedby,
                    expiryDate: x.expiryDate
                }
            }
            return item
        })

        res.json({
            message: "item return successfully",
            itemslist: itemsList
        })
    }catch(err){
        return res.json({
            message: "server error",
            error: err.message
        })
    }
})

//POST	/api/items	—	Create new item
itemRouter.post("/", authMiddleware, householdMiddleware, async (req, res) => {
    const userId = req.userId;
    const householdId = req.householdId;
    const parsedData = itemSchema.safeParse(req.body);

    if(!parsedData.success){
        return res.json({
            message: "invalid format"
        })
    }

    const { name, category, status, quantity, expiryDate} = parsedData.data;

    try{
        const item = await Item.findOne({name , householdId: householdId})

        if(item){
            await Item.findByIdAndUpdate({_id: item._id}, {$inc: {quantity: quantity}})
            return res.json({
                message: "item updated"
            })
        }


        const newItem = await Item.create({
            name,
            category,
            status,
            quantity,
            expiryDate,
            householdId: householdId,
            addedby: userId
        })

        res.json({
            message: "items added successfully",
            newItem: newItem
        })
    }
    catch(err){
        return res.json({
            message: "server error",
            error: err.message
        })
    }
})

//PUT	/api/items/:id	—	Update item details

itemRouter.put("/:id", authMiddleware, householdMiddleware, async (req, res) => {
    const userId = req.userId;
    const householdId = req.householdId;
    const itemId = req.params.id;
    const parsedData = itemSchema.safeParse(req.body);
    const { name, category, status, quantity, expiryDate} = parsedData.data;

    try{
        const updatedata = {
            name: name,
            category: category,
            status: status,
            quantity: quantity,
            addedby: userId,
            householdId: householdId,
            expiryDate: expiryDate
        }

        const item = await Item.findByIdAndUpdate({ _id: itemId}, updatedata, { new: true })

        res.json({
            message: "item updated successfully",
            item
        })
    }catch(err){
        return res.json({
            message: "server error",
            error: err.message
        })
    }
})

//PATCH	/api/items/:id/status	{status}	Mark used/wasted

itemRouter.patch("/:id/status", authMiddleware, householdMiddleware, async(req, res) => {
    const status = toLowerCase(req.body);
    const itemsId = req.params.id;
    
    let state = ["used", "wasted"];

    if(!state.includes(status)){
        return res.json({
            message: "invalid format"
        })
    }

    try{
        const item = await Item.findByIdAndUpdate({ _id: itemsId }, {status: status}, {new: true})

        const result = {
            name: item.name,
            status: item.status
        }

        res.json({
            message: "item updated",
            updatedItem: result 
        })
    }
    catch(err){
        return res.json({
            message: "server error",
            error: err.message
        })
    }
})

//DELETE	/api/items/:id	—	Remove item

itemRouter.delete("/:id", authMiddleware, householdMiddleware, async(req, res) => {
    const itemId = req.params.id;

    try{
        const item = await Item.findByIdAndDelete({ _id: itemId })

        if(item == null){
            return res.json({
                message: "items doesnot exists"
            })
        }

        res.json({
            message: "item deleted successfully",
            name: item.name,
            id: item._id 
        })
    }
    catch{
        return res.json({
            message: "server error",
            error: err.message
        })    
    }
})

export default itemRouter;