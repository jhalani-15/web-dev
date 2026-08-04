//promise


// let firstpromise=new Promise((resolve,reject)=>{

// console.log("babbar");
// // resolve(1001);
// // reject(new Error("internal server error found"));
// setTimeout(function saymyname(){
//     console.log("love babbar");
// }
// ,1000);
// resolve(1);
// });


// let promise1=new Promise((resolve,reject)=>{
//     let success=true;
//     if(success)
//     {
//         resolve("promise fulfilled");
//     }
//     else{
//         reject("promise rejected");
//     }

// }
// );
// promise1.then((message)=>{
//     console.log("first message"+ message);
//     return ("second message is fulfilled");}
// ).then((message)=>{
//     console.log("second message is"+message);
// }).finally((message)=>{
//     console.log('mein toh final hu, mein toh hamesha chalunga')
// });
// }).catch((error)=>{
//     console.log("error"+error);
// }

let promise1=new Promise((resolve,reject)=>{
    setTimeout(resolve,1000,"first");
});
let promise2=new Promise((resolve,reject)=>{
    setTimeout(resolve,2000,"second");
});
let promise3=new Promise((resolve,reject)=>{
    setTimeout(reject,4000,"third");
});
Promise.all([promise1,promise2,promise3])
.then((values)=>{
    console.log(values);
}).catch((error)=>{
    console.error("error:"+error);
})
