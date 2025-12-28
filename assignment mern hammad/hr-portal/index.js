import express from 'express'
import dotenv from 'dotenv'
import connectToDB from './Config/connectToDb.js'
import EmployeeRouter from './Routers/EmployeeRouter.js';
import cors from "cors"

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors())

connectToDB();

app.get("/" , (req,res) => {
    return res.status(200).json({message: "Welcome to Our App"})
})
app.use("/employee",EmployeeRouter)

app.listen(process.env.PORT,() =>{
    console.log(`App running: http://localhost:${process.env.PORT}`);
})