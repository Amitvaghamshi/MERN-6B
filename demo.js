// let str="hello world";;
// console.log(str);

// if(12<20){
//     console.log("12 is less than 20");
// }else{
//     console.log("12 is not less than 20");
// }

// //loops
// for(let i=0;i<20;i++){
//     console.log(i);
// }

// //array
// let arr=[1,45,32,133,45];
// arr.push(26);
// arr.pop();
// console.log(arr);

// //Object
// let obj={
//     name:"rahul",
//     age:24,
//     marks:{
//         tenth:85,
//         twelth:{
//             physics:90,
//             chemistry:88,
//             maths:92
//         }
//     }
// }
// console.log(obj.marks.twelth.maths);
// obj["age"]=27;
// obj["city"]="New York";
// console.log(obj);


// //function
// // function sum(a,b){
// //     return a+b;
// // }
// let sum = (a,b)=>{
//     return a+b;
//  }
// let res=sum(3,10);
// console.log(res);



function sum(a,b){
    return a+b;
}
function subs(a,b){
    return a-b;
}
function mult(a,b){
    return a*b;
}
module.exports={sum,subs,mult}