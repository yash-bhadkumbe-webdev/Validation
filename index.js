const express = require('express')
const app = express()
const path = require('path')
const bodyParser = require('body-parser')

const connectDB = require('./config/connectDB')
const userSchema = require('./Models/Register')

connectDB();
app.get('/',(req,res)=>{
    res.send("connected")
})
app.use(bodyParser.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname,'public')))

//post data

app.post('/',async (req,res)=>{
    const {name,email,password,phone}=req.body;
    try {
        await userSchema.create({name,email,password,phone})
        console.log("data saved")
        res.status(200).json(saved)

    }catch (e) {
        res.status(400).json({message:"data not geted"})
    }
})
app.listen(4001,()=>{
    console.log("started...")
})
