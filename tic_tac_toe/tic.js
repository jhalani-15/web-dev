const box=document.querySelectorAll('.col');
const resetbtn=document.querySelector('#reset-btn');
const msgContainer=document.querySelector('msg-box');
const msg=document.querySelector('#msg');

let gameOver=false;
let turn0=true;
const win=[
    [0 , 1, 2],[0,3,6],[0,4,8],[1,4,7],[2,5,8],[2,4,6],[3,4,5],[6,7,8]
];
box.forEach(function(col){
    col.addEventListener('click',function(e){
        if (gameOver===false){
            if(col.innerText===""){
        if(turn0===true){
        col.innerText="o";
    turn0=false;}
    else{
        col.innerText="x"
        turn0=true;
    }
    // col.disabled=true;
    checkWinner();
}
}
    });

});

function checkWinner() {

    for (let i = 0; i < win.length; i++) {

        let a = win[i][0];
        let b = win[i][1];
        let c = win[i][2];

        if (
            box[a].innerText !== "" &&
            box[a].innerText === box[b].innerText &&
            box[b].innerText === box[c].innerText
        ) {
        //    msg.innerText= console.log(box[a].innerText);
            displayWinner(box[a].innerText);
        }
    
  if (gameOver === false) {
    checkDraw();
}
}
        
    

};
function displayWinner(winner){
    msg.innerText=`${winner} WINS!`;
    gameOver=true;
   
  
}

function checkDraw(){
    let filled = true;

    box.forEach(function(col) {
        if (col.innerText === "") {
            filled = false;
        }
    });

    if (filled === true) {
        displayDraw();
    }
   
}
resetbtn.addEventListener('click',function(e){
turn0=true;
gameOver=false;
box.forEach(function(col){
    col.innerText="";
})
msg.innerText="";
})
function displayDraw(){
 msg.innerText=`DRAW`;
    gameOver=true;
};
