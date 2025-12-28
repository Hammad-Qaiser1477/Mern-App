import Employee from "../Models/EmployeeModel.js"

const createEmployee = async (req, res) => {
    try {
        let { name, age, email, contact, designation, salary, leave_balance } = req.body
        const existedEmployee = await Employee.findOne({ email })
        if (existedEmployee) {
            return res.status(409).json({ success: false, message: `Email ${email} already exists` })
        }
        const employee = await Employee.create({ name, age, email, contact, designation, salary, leave_balance })
        return res.status(201).json({ success: true, employee })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}
const fetchEmployee = async (req, res) => {
    try {
        const employee = await Employee.find();
        return res.status(200).json({ success: true, employee })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}
export {
    createEmployee, fetchEmployee
}