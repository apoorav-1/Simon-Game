let gameseq = [];
let userseq = [];
let arr = ["red" , "yellow" , "green" , "purple"];
let start = false;
let level = 0;
let h3 = document.querySelector("h3");
let body = document.querySelector("body");
body.addEventListener("keypress" , ()=>{
    console.log("key preesed");
    if(start == false){
     start = true;
     levelup();
    
    }    

});
function userFlash(btn){
    
 btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    }, 400);
}
function gameFlash(btn){
    
 btn.classList.add("gameflash");
    setTimeout(function(){
        btn.classList.remove("gameflash");
    }, 400);
}
function levelup(){
level++;
h3.innerText = `level ${level}`;

//random button choose
let ridx = Math.floor(Math.random()*3);
let rancolor = arr[ridx];
let rcolor = document.querySelector(`.${rancolor}`);
gameseq.push(rancolor);
setTimeout(()=>{gameFlash(rcolor)} , 1000);


}

function checkAns(idx){
    if(userseq[idx] === gameseq[idx]){
        if(userseq.length == gameseq.length){
            levelup();
            userseq  = [];
        }
    }
    else{
        h3.innerHTML = `Game over your score is <b>${level}</b> <br> press anykey to start`;
        let game = document.querySelector("body");
        game.style.backgroundColor = "red";
        setTimeout(function(){
            game.style.backgroundColor = "white";
        }, 150);
        
        resetGame();

    }
     
}
function btnpress(){
    let btn = this;
    let userColor = btn.getAttribute("id");


    userseq.push(userColor);
    
    userFlash(btn);

    checkAns(userseq.length-1);


}
allbtns = document.querySelectorAll(".div");
for(btn of allbtns){

btn.addEventListener("click" , btnpress);

}

function resetGame(){
    start = false;
    gameseq = [];
    userseq = [];
    level = 0;
}