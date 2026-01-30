let gameSeq = [];
let userSeq = [];
let btns = ["red","purple","green","yellow"];
let started = false;
let level = 0;

let highScore = 0;


let h2 = document.querySelector("h2");
document.addEventListener("keypress",function () {
    if(started == false){
        console.log("game is started");
        started = true;

        levelup();
        
    }      
});

function flashbtn(event){
    
    event.classList.add("flash");
    setTimeout(function(){
        event.classList.remove("flash");

    },250);
};

function userflash(event){
    
    event.classList.add("userflash");
    setTimeout(function(){
        event.classList.remove("userflash");

    },250);
};



function levelup(){
    userSeq = [];
    level++;
    if(highScore < level){
        highScore = level

    };
    
    h2.innerText = `Level ${level}`;

    let randinx = Math.floor(Math.random()*btns.length);
    let randcolor = btns[randinx];
    let randbtn = document.querySelector(`.${randcolor}`);
    gameSeq.push(randcolor);
    console.log(gameSeq,"gameseQ is print");


    flashbtn(randbtn);
};

function checker(idx){
    
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelup,1000);
        }
    }else{
        h2.innerHTML = `Game Over! Your Score was ${level} Highest Score ${highScore}<br> press any key to restart the game.`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
        },125);
        reset();
        
    }

};

function btnpress(){
    let btn = this;
    userflash(btn);
    usercolor = btn.getAttribute("id");
    userSeq.push(usercolor);
    console.log(userSeq);
    checker(userSeq.length -1);
    

};
let allbtn = document.querySelectorAll(".btn");
for(let btn of allbtn){
    btn.addEventListener("click",btnpress);
    console.log("this is button");
    

};

function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}