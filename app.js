let gameSeq = [];
let userSeq = [];

let btns = ["red", "yellow", "orange", "blue"];

let started = false;
let level = 0;
let gameOver = false;

let h2 = document.querySelector("h2")


document.addEventListener("click", () => {
    if (!started && !gameOver) {
        console.log("Game is Started...");

        // first start
        started = true;
        setTimeout(levelUp, 1000);
    }
    else if (!started && gameOver) {
        console.log("Game is Started again...");

        // restart after game over
        reset();
        started = true;
        gameOver = false;
        setTimeout(levelUp, 1000);
    }
});


function gameFlash(btn) {
    btn.classList.add("gameflash");
    if(level <= 2){
        setTimeout(() => {
            btn.classList.remove("gameflash");
        }, 700)
    } else if(level > 2 && level <= 6){
        setTimeout(() => {
            btn.classList.remove("gameflash");
        }, 500)
    }else if(level > 6 && level <= 11) {
        setTimeout(() => {
            btn.classList.remove("gameflash");
        }, 300)
    }else {
        setTimeout(() => {
            btn.classList.remove("gameflash");
        }, 200)
    }
}


function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(() => {
        btn.classList.remove("userflash");
    }, 250)
}


function levelUp() {
    userSeq = [];

    level ++;
    h2.innerHTML = `Level ${level}`


    let randomIdx = Math.floor(Math.random() * 4);
    let randomColor = btns[randomIdx];
    let randomBtn = document.querySelector(`.${randomColor}`);
    // console.log(randomIdx);
    // console.log(randomColor);
    // console.log(randomBtn);

    gameSeq.push(randomColor);
    // console.log(gameSeq);

    gameFlash(randomBtn);
}


function checkAns(idx) {
    // console.log("cuu level : ", level);

    if(gameSeq[idx] === userSeq[idx]){
        if(gameSeq.length == userSeq.length){
            setTimeout(levelUp,1000);
        }
    } else {
        h2.innerHTML = `Game Over! Your Score is <b>${level}</b> <br> Click anywhere to restart.`

        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(()=>{
            document.querySelector("body").style.backgroundColor = "white";
        },150)

        started = false;
        gameOver = true;
    }
}


function btnPress(e) {
    
    if (!started) return; 
    
    e.stopPropagation(); 

    // console.log(this);
    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    // console.log(userSeq);

    checkAns(userSeq.length-1);
}

let allBtn = document.querySelectorAll(".btn");
for (btn of allBtn) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    gameSeq = [];
    userSeq = [];
    level = 0
}