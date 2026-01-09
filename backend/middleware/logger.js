const fs=require("fs");
let logger=(req,res,next)=>{
    let msg=req.method +" is made on url "+req.url+" at "+new Date();
    fs.appendFileSync("../backend/log.txt",msg);
    fs.appendFileSync("../backend/log.txt","\n");    
    next();
}

module.exports=logger;
