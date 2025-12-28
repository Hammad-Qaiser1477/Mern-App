import mongoose from "mongoose";
const EmployeeSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    contact: {
        type: String,
        required: true
    },
    designation: {
        type: String,
        required: true

    },
    salary: {
        type: String,
        required: true
    },
    leave_balance : {
        type: String,
        required: true
    }
},
{ timestamps: true }
);
const Employee = mongoose.model("Employee", EmployeeSchema)
export default Employee