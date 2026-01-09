let timeLogger=(req,res,next)=>{
   let pre=new Date().getTime();
   next();
   let after=new Date().getTime();
   console.log(after-pre+"ms");
}
module.exports=timeLogger;