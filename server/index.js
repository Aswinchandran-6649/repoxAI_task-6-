require('dotenv').config()
const express = require('express')
const cors = require('cors')
const route = require('../server/routes')

require('./db')

const employee = express()

employee.use(express.json())


employee.use(cors())

employee.use(route)


const PORT = process.env.port

employee.listen(PORT,()=>{
    console.log('server running at port successfully'); 
})