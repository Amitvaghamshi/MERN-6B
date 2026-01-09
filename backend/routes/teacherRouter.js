const express=require("express");
const fs=require("fs");

const teacherRouter=express.Router();

teacherRouter.get("/",(req,res)=>{
       let data=fs.readFileSync("./data.json",{encoding:"utf-8"});
       let parse_data=JSON.parse(data);
       console.log("all teachers");
        res.send(parse_data.teachers);
})

teacherRouter.post("/add",(req,res)=>{
    let teacher=req.body;
    let data=fs.readFileSync("./data.json",{encoding:"utf-8"});
    let parse_data=JSON.parse(data);
    parse_data.teachers.push(teacher);
    fs.writeFileSync("./data.json",JSON.stringify(parse_data));

    res.send("teacher added successfully");
})

module.exports=teacherRouter;