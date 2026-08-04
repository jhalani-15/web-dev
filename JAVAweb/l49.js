

let src={
    age:15,
    wt:67,
    ht:56
};
// let src2={
//     value:45,
//     data:45
// };
// console.log(obj);
// obj.color="white"
// console.log(obj);
// let dest={...src};
// src.age=90;

let dest={};
for(let key in src){
  let newKEY=key; 
  let newVALUE=src(key);
  dest[newKEY]=newVALUE;
}

// let dest=Object.assign({},src,src2)
console.log("src:" ,src);
console.log("dest:", dest);

 