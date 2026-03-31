const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors');
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
const UserTb = require('./models/UserSchema');

mongoose.connect("mongodb://127.0.0.1:27017/cruddb")
.then(() => console.log("connection open"))
.catch(() => console.log("connection failed"))

app.post('/addrecord',(req,res) => {
    UserTb.create(req.body)
    .then(() => res.json({flag:1,msg:"Record Added Successfully!"}))
    .catch(() => res.json({flag:0,msg:"Record Is Not Added!"}))
})

app.get('/display',(req,res) => {
    UserTb.find()
    .then((data) => res.json(data))
    .catch((err) => console.log(err))
})

app.delete('/deleterecord/:id',(req,res) => {
    UserTb.findByIdAndDelete(req.params.id)
    .then((user) => {
        if(!user){
            return res.json({flag:0,msg:"Record Not Found"})
        }

        res.json({flag:1,msg:"Record Deleted Successfully!"})
    }).catch(() => res.json({flag:0,msg:"Error"}))
})

app.get('/display/record/:id',(req,res) => {
    UserTb.findById(req.params.id)
    .then((user) => {
        if(!user){
            return res.json({flag:0,msg:"No Record Found!"})
        }

        res.json(user)
    }).catch(() => res.json({flag:0,msg:"Error"}))
})

app.post('/edit/:id',(req,res) => {
    UserTb.findByIdAndUpdate(req.params.id,req.body,{new:true})
    .then(() => res.json({flag:1,msg:"Record Updated Successfully!"}))
    .catch(() => res.json({flag:0,msg:"Record Not Updated Successfully!"}))
})

app.get("/",(req,res) => {
    res.send("Hello From Backend")
})

app.listen(port,() => {
    console.log(`The Server Is Listing On ${port}`)
})