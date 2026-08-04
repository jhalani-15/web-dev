// let obj={
//     name: 'LOVE' ,
//     age:15,
//      height: "6ft 1in",
//      greet:function(){
//         console.log("helllo ji kaiso ho saare");
//      }
// };
// for (let key in obj)
// {console.log(key,obj[key]);}
// console.log(obj)
// obj.greet();
// console.log(typeof());
// let obj2=obj;

// let arr= [1,2,4,5,];
// console.log(arr);
// // let brr=new Array(1,"love",true);
// // console.log(brr);
// let brr= ['love', 1, 'babar'];
// brr.push('hello');
// brr.pop();
// brr.shift();
// brr.unshift('hello');
// brr.push(40);
// brr.push(70);
// brr.push(56);
// console.log(brr);
// console.log(brr[1]);
// console.log(brr.slice(2,4));
// brr.splice(1,2,'kunal');
// console.log(brr);
// brr.splice(1,0,'kun');
// console.log(brr);
// let arr=[20,30,40];

// // let ansarray=arr.map((number)=>{
// // return number*number;
// // })
// // console.log(ansarray);
  
// arr.map((number,index)=>
// { console.log(number);
//     console.log(index);

// })
// let arr=[1,2,3,4,5];
//  arr.filter((number)=>{
// if(number%2==0)
//     console.log('even', number);
// else
//     console.log('odd',number)
// })
// let arr=['love',1,2,3];
// let ans=arr.filter((value)=>
// {
//     if(typeof(value)==='string')
//         return true;
//     else
//         return false;
// }
// )
// console.log(ans);
// let arr=[10,20,30,30];
// let ans=arr.reduce((acc,curr)=>{
// return acc+curr

// })
// console.log(ans);
// let arr=[1,4,7,9];
// // arr.sort();
// // console.log(arr);
// console.log(arr.indexOf(9));
// let arr=[1,4,5,8,9,60];
// arr.forEach((value, index)=>
// {
//     console.log("Number:" , value ,"Index:" , index);
// })

// let arr=[10,20,30,40];
// for(let value of arr){
//     console.log(value);
// }
// let brr='babbar';
// for(let value of brr){
//     console.log(value);
// }
let arr=[10,20,30,40,50];
function getSum(arr){
    let len=arr.length;
    let sum=0;
    for(let index=0;index<len;index++){
sum=sum+arr[index];
    }
    return sum;
}
let totalSum=getSum(arr);
console.log(totalSum);