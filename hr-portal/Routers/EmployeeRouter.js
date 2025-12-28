
import express from "express"
import * as EmployeeController from "../Contollers/EmployeeController.js"

const EmployeeRouter =  express.Router()

EmployeeRouter.post("/", EmployeeController.createEmployee )
EmployeeRouter.get("/", EmployeeController.fetchEmployee )



export default EmployeeRouter
