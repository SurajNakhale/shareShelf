import express from "express";
import connectDB from "./db.js";
import authRouter from "./routes/auth.js";
import dashboardRouter from "./routes/dashboard.js";
import houseRouter from "./routes/household.js";
import itemRouter from "./routes/item.js";


const app = express();

connectDB();

app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/dashboard", dashboardRouter);
app.use("/api/household", houseRouter);
app.use("/api/items", itemRouter);



app.listen(3000, () => {
    console.log("server running on port 3000")
})