const express = require('express')
const mongoose = require('mongoose')
require('dotenv').config();

let app = express()
app.use(express.json())

let userSchema = mongoose.Schema({
    name:{
        type:String,
        required : [true,"Name is Required"],
        minlength : [3,"Name should be atleast 3 Characters"]
    },
    age:{
        type:Number,
        required : [true,"Age is required"],
        min:[10,"Minimum age is 10"]
    },
    email:{
        type : String,
        unique : [true,"Email Already exists"],
        required:[true,"Email is Required"]
    },
    password:{
        type:String,
        required:[true,"Password is Required"],
        minlength:[8,"Minimum 8 characters should be entered"]
    },
    height:{
        type:Number,
        required:[true,"Height is required"]
    },
    weight:{
        type:Number,
        required : [true,"Weight Field is Mandatory"]
    },
    role:{
        type:String,
        required : [true,"Role Field is mandatory"],
        enum:["user","admin"]
    }
},{timestamps:true})

let userModel = mongoose.model("users",userSchema)

app.post("/register",(req,res)=>{
    let body = req.body
    userModel.create(body)
    .then(()=>{
        console.log("User Registered")
    })
    .catch((err)=>{
        console.log(err)
    })
})

app.get("/users",(req,res)=>{
    let data = userModel.find()
    .then((data)=>{
        console.log(data)
    })
    .catch((err)=>{
        console.log(err)
    })
})

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Atlas Database Connected")
})
.catch((err)=>{
    console.log(err)
})

app.listen(process.env.port||3000,()=>{
    console.log("Server is running on port 3000")
})