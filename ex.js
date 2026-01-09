// let {sum,subs,multiply}=require("./demo.js");

// console.log(multiply(5,10));


let fs=require("fs");

// fs.readFile("./dummy.txt",{encoding:"utf-8"},(err,data)=>{
//     console.log(data);
// })

fs.writeFile("./dummy.txt","Hello from fs module",(err)=>{
    console.log("File written successfully");
})
console.log("After file write");