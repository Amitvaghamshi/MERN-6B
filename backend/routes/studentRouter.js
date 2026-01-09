const express=require("express");
const fs=require("fs")
const studentRouter=express.Router();

studentRouter.get("/",(req,res)=>{
       let data=fs.readFileSync("./data.json",{encoding:"utf-8"});
       let parse_data=JSON.parse(data);
       console.log("alll students");
        res.send(parse_data.students);
})

studentRouter.post("/add",(req,res)=>{
    let student=req.body;
 //   console.log(student);
    let data=fs.readFileSync("./data.json",{encoding:"utf-8"});
    let parse_data=JSON.parse(data);
    parse_data.students.push(student);
    fs.writeFileSync("./data.json",JSON.stringify(parse_data));

    res.send("student added successfully");
})

module.exports=studentRouter;