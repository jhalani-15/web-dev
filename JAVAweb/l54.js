//time performance

//code 1
// t1=performance.now()
// for(let i=0;i<=100; i++){
//     let para=document.createElement('p');
//     para.textContent="this is content"+i;
//     document .body.appendChild(para);

// }
// t2=performance.now()

// console.log("total time taken  "+(t2-t1));








// code 2
t3=performance.now()
let mydiv=document.createElement('div');
for(let i=0;i<=100;i++
){
    let para=document.createElement('p');
    para.textContent="this is content"+i;
    mydiv.appendChild(para);
}
document.body.appendChild(mydiv);
t4=performance.now();
console.log("total time taken "+(t4-t3));


//best code
t5=performance.now()

let fragment=document.createDocumentFragment()
for(let i=0;i<=100;i++){
    let para=document.createElement('p');
    para.textContent="this is content"+i;
    fragment.appendChild(para);
}
document.body.appendChild(fragment);
t6=performance.now();
console.log("total time taken"+(t6-t5));



 