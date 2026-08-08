const randomNumber=(parseInt(Math.random()*100 + 1 ));
const submit=document.querySelector('#subt');
const userInput=document.querySelector('#guessfield');
const guessSlot=document.querySelector('.guesses');
const remaining =document.querySelector('.lastresult');
const loworhigh=document.querySelector('.loworhi');

const startOver=document.querySelector('.resultParas');

const p=document.createElement('p');

let prevGuess=[];
let numGuess=1;
console.log(randomNumber);

let playGame =true;
if (playGame){
    submit.addEventListener('click', function(e){
        e.preventDefault();
   const guess= parseInt(userInput.value);
   console.log(guess);
    validateguess(guess);

    })
}

function validateguess(guess){
    if(isNaN(guess) ||guess<1 || guess>100){
        alert("Please Enter a Valid Number");
    }
    else{
        prevGuess.push(guess);
        if(numGuess===11){
displayguess(guess);
displaymsg(`Game Over! Random Number was ${randomNumber}`)
endgame();
        }
else{
    displayguess(guess);
    checkguess(guess);
}

        }
    }


function checkguess(guess){
if(guess===randomNumber){
    displaymsg(`WOAH! You guessed it right`)
    endgame();}
else if(guess<randomNumber){
      displaymsg(`Number is TOO Low`);

}
else if(guess>randomNumber){
      displaymsg(`Number is TOO High`);
      
}
   


}
function displayguess(guess){
userInput.value=''
guessSlot.innerHTML += `${guess} `
numGuess++;
remaining.innerHTML=`${11-numGuess}`
}

function displaymsg(message){
loworhigh.innerHTML=`<h2>${message}</h2>`;

}


function endgame(){
userInput.value='';
userInput.setAttribute('disabled', '')
p.classList.add('button');
p.innerHTML=`<button id="newGame">Start New Game</button>`;
startOver.appendChild(p);
playGame=false;
newgame();

}
function newgame(){

const newgamebutton=document.querySelector('#newGame');
newgamebutton.addEventListener('click',function(e){
   
   let randomNumber=(parseInt(Math.random()*100 + 1 ));
 prevGuess=[];
numGuess=1;
guessSlot.innerHTML='';
userInput.removeAttribute('disabled');
remaining.innerHTML=`${11-numGuess}`;
startOver.removeChild(p);

//  playGame=true;
loworhigh.innerHTML='';



});

};
