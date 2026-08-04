


// function changeText(event){
//     console.log(event); 
// let fpara = document.getElementById('fpara');
// fpara.textContent="hello babar"
// }
// let fpara=document.getElementById('fpara');

// fpara.addEventListener('click',changeText);

let anchorelement=document.getElementById('fanchor');
anchorelement.addEventListener('click',function(event){
    event.preventDefault();
    anchorelement.textContent='click done bhehen'
})