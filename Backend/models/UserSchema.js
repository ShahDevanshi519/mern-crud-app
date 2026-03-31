const mongoose = require('mongoose');

const UserTb = new mongoose.Schema({
    name:String,
    email:String,
    password:String,
    mobile:Number
})

const UserTable = mongoose.model("User",UserTb);

module.exports = UserTable;