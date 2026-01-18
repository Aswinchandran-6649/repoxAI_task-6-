const mongoose = require('mongoose')

const employeeSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique: true
    },
    department:{
        type:String,
        required:true
    },
    salary:{
    type:Number,
    required:true,
    min: [1]
    }

})
const employee = mongoose.model("employee",employeeSchema)
module.exports = employee