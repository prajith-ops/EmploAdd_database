const mongoose = require('mongoose')

const dataSchema = new mongoose.Schema({
    name: String,
    designation: String,
    location: String ,
    salary:Number
})

module.exports = mongoose.model('employees',dataSchema)