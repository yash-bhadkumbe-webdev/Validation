const mongoose = require('mongoose')

const connectDB= async ()=>{
  try {
      await mongoose.connect("mongodb://localhost:27017/Register")
      console.log('data base connected')
  }catch (e) {
      console.log("not connected")
  }
}
module.exports=connectDB;