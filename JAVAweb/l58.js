//closure


//nested function
// let name="manish";
function outerfunction(){
     let name="babbar";
     function innerfunction(){
        // let name="love";
        console.log(name);
     }
     return innerfunction;
}
let inner=outerfunction();
inner();