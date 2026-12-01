/*var v1=23
let l1="Hellooooo"
const c1=98.7
console.log(v1)
//reassign 
v1=9
console.log(v1)
//redeclare
var v1=34
console.log(v1)
//let reassign 
l1="umaa"
console.log(l1)
//const redeclare

//operator
let a=7
let b="7"
console.log(a==b)
console.log(a===b)

//data types
let a1=9
let a2=9.4
let a3="umss"
let a4=true
let a5=null;
let a6
console.log(a1)
console.log(a2)
console.log(a3)
console.log(a4)
console.log(a5)
console.log(a6)

//Normal function
function sum(a,b){
    return a+b;
}
console.log(sum(10,20))

//Arrow function 
let add=(a,b)=>{console.log(a+b)}
add(30,20)

//Anonymous function
let add1=function(a,b){
    return a+b;
}
console.log(add1(10,20));

//synch
console.log(10)
console.log(20)

//asynch
console.log("start")
setTimeout(()=>{
    console.log("delay")
},2000)
console.log("waiting..")
console.log("end")

//promises
const mypromise=new Promise((resolve,reject)=>{
    let orderPlaced=true
    if(orderPlaced){
        resolve("order placed successfully")
    }else{
        reject("order rejected")
    }
})
mypromise.then((result)=>{
    console.log(result)
})
.catch((result)=>{
    console.log(result)
})
.finally(()=>{
    console.log("no orders")
})*/

// async function greet(){
//     return "  Hii Helloo welcome  "
// }
// greet().then((result)=>{
//     console.log(result)
// })

// function greet(){
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             console.log("delay time")
//         },2000)
//     })
// }
// greet()
// greet().then((res)=>{
//     console.log(res)
// })

// async function greet(){
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             console.log("delay time")
//             resolve()
//         },2000)
//     })
// }
//  async function dis(){
//     console.log("start")
//     let name=await greet()
//     console.log("end")
   
// }
// dis()
 