
// const randomD1=Math.floor(Math.random()*6)+1;
// const randomD1=Math.floor(Math.random()*6)+1;
const rollbutton=document.querySelector('.btn');
const sound=new Audio('diceroll.mp3');
console.log(rollbutton);


const p1=document.querySelector('.img1');
const p2=document.querySelector('.img2');
const head=document.querySelector('.header');

 rollbutton.addEventListener('click',function(e){
    
const random1=Math.floor(Math.random()*6)+1;
const random2=Math.floor(Math.random()*6)+1;
p1.src = `dice${random1}.webp`;
    p2.src = `dice${random2}.webp`;
  p1.classList.add("roll");
    p2.classList.add("roll");

    sound.play();
    setTimeout(() => {
        

    if (random1 > random2) {
        head.innerText = " Player 1 Wins!🎉";
    }
    else if (random2 > random1) {
        head.innerText = " Player 2 Wins!🎉";
    }
    else {
        head.innerText = " It's a Draw!🤝";
    }

        p1.classList.remove("roll");
        p2.classList.remove("roll");
   
   }, 1200);
   head.innerText="";


  
     
});

