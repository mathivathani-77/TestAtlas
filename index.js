const express = require('express')
const mongoose =require('mongoose')
require('dotenv').config();


let app=express()
app.use(express.json())
let userSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true, "Name is required"],
        minLength:[3,"Atleast 3 char Needed In Name"]
    },
    Age:{
        type:Number,
        required:[true,"Age is required"],
        min:[16, "Age should be atleast 16"]
    },
    email:{
        type:String,
        unique:[true, "Email already registered"]
    },
    password:{
        type:String,
        required:[true,"Password is required"],
        minLength:[8, "Min 8 char are required"]
    },
    height:{
        type:Number,
        required:[true,"Height field is mandatory"],
    },
    weight:{
        type:Number,
        required:[true,"Weight field is mandatory"]
    },
    role:{
        type:String, 
        required:[true,"Role field is required"],
        enum:["user","admin"]
    }
},{timestamps:true})
let userModel=mongoose.model("users",userSchema);

app.post("/register",(req,res)=>{
    let body=req.body;
    userModel.create(body)
    .then(()=>console.log("User Registered"))
    .catch((err)=>console.log(err))
})

app.get("/users",(req,res)=>{
    userModel.find()
    .then((data)=>console.log(data))
    .catch((err)=>console.log(err))
})
mongoose.connect(process.env.MONGODB_URI)
.then(()=>{
    console.log("Atlas Database Connected")
})
.catch((err)=>{
    console.log(err)
})

app.listen(process.env.port||3000,()=>{
    console.log("Server is running on port 3000")
})

