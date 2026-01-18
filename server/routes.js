const express = require('express')
const employeeController = require('./controller/addEmployeeController')

const route  = express.Router()

route.post('/add-employee',employeeController.addEmployeeController)
route.get('/get-employees',employeeController.getEmployeeController)
route.delete('/employees/:id',employeeController.deleteEmployeeController)
route.get('/employee/:id', employeeController.getSingleEmployeeController);
route.put('/update-employee/:id', employeeController.updateEmployeeController);
module.exports= route