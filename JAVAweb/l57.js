//async function


// async function getdata() {
//     setInterval(function(){
//         console.log("i am inside set timeout block");
//     },3000);
    
// }
//  let output=getdata();

//fetch api

async function getdata(){

    //get request-async
    let response=await fetch('https://jsonplaceholder.typicode.com/todos/1');
 console.log(response);
    // parse json-async
    let data= await response.json();
     console.log(data);
}
getdata();
async function postdata(){

    const response=await fetch('https://dummyjson.com/posts/add',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
        body: JSON.stringify({
            title:'love babbar-> Iam in love with someone',
            userID:5,
        })  
    })
    let data=await response.json();
    console.log("post data response: ",data);
}