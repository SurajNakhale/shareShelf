import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { householdMiddleware } from "../middleware/household.js";
import { Item } from "../models/item.js";

const dashboardRouter = express.Router();

dashboardRouter.get("/stats", authMiddleware, householdMiddleware, async(req, res)=> {
    const householdId = req.householdId;

    try{
        const items = await Item.find({ householdId: householdId });

        if(!items){
            return res.json({
                message: "no items exists"
            })
        }

        const usedItems = items.map(x => {
            if(x.status == "used"){
                return x;
            }
        })

        const totalusedItems = usedItems.length;
        const totalItems = items.length;

        const wastescore = (totalusedItems/totalItems)*100;

        
        res.json({
            wastescore: wastescore,
            items: items
        })
    }
    catch(err){
        return res.json({
            message: "server error",
            error: err.message
        })   
    }
})

//GET	/api/dashboard/expiring	Items expiring in 24h
dashboardRouter.get("/expiring", authMiddleware, householdMiddleware, async(req, res) => {
    const today = new Date();
    const next24h = new Date(today.getTime() + 24 * 60 * 60 * 1000);

    try{
        const items = await Item.find({ householdId: req.householdId });

        const expiryitemsin24h = items.filter(x => {
            if(x.expiryDate >= today && x.expiryDate <= next24h){
                return x;
            }
        })

        res.json({
            message: "items expiring in 24hr are: ",
            items: expiryitemsin24h
        })
    }
    catch(err){
         return res.json({
            message: "server error",
            error: err.message
        })                  
    }
})   

export default dashboardRouter;