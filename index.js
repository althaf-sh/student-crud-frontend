const express=require("express");
const mongoose=require("mongoose");
const cors = require("cors");
const app= express();
require("dotenv").config();
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI).then(()=>{
    console.log("mongodb connected")
})

app.use(cors());
const logRouter=require('./routes/authroutes')
const student=require('./routes/students')
app.use('/',logRouter);
app.use("/student",student)

app.listen(3000,()=>{console.log("....")});  