const express=require("express");
const fs=require("fs");
const { parse } = require("path");
const timeLogger =require("./middleware/timeLogger");
const logger=require("./middleware/logger");
const studentRouter=require("./routes/studentRouter");
const teacherRouter=require("./routes/teacherRouter");
const app=express();

//middleware
app.use(express.json())
app.use(timeLogger)
app.use(logger )

//ROUTES
app.use("/students",studentRouter);
app.use("/teachers",teacherRouter);


app.listen(7500,()=>{
    console.log("server is running on port 7500");
})

