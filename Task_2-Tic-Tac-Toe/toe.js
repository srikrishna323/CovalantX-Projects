let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset");
let newGame=document.querySelector("#new-game");
let visibleGame=document.querySelector(".game");
let msgContainer=document.querySelector(".msg-conatainer");
let msg=document.querySelector("#msg");

let playerScore=document.querySelector(".PlayerScore");
let CompScore=document.querySelector(".CompScore");

let playerX=document.querySelector(".PlayerX");
let playerO=document.querySelector(".PlayerO");

let UserS=document.querySelector(".UserScore");
let CompS=document.querySelector(".Comp");

let Vplayer=document.querySelector(".Player");
let Vcomp=document.querySelector(".Computer");
let pc=document.querySelector(".VS");

let home=document.querySelector("#home");
let control=document.querySelector(".Controllers");
let mode="";



function player(){
    pc.classList.add("hide");
    visibleGame.classList.remove("hide");
    console.log("player Clicked");
    resetbtn.classList.remove("hide");
    home.classList.remove("hide");
    playerScore.classList.remove("hide");
    CompScore.classList.add("hide");
    control.classList.remove("hide");
    mode="playerMode";
    // startPlayerMode();
}
function computer(){
    pc.classList.add("hide");
    visibleGame.classList.remove("hide");
    console.log("comp Clicked");
    home.classList.remove("hide");
    resetbtn.classList.remove("hide");
    CompScore.classList.remove("hide");
    playerScore.classList.add("hide");
    control.classList.remove("hide");
    mode="CompMode";
    // startComputerMode();
}


let turnO=true;

let pX=0;
let pO=0;



playerX.innerText = `PlayerX ${pX}`;
playerO.innerText= `PlayerO ${pO}`;

UserS.innerText = `User ${pX}`;
CompS.innerText = `Computer ${pO}`;

let winPattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,4,6],
    [2,5,8],
    [3,4,5],
    [6,7,8]
];

let count=0;
let win=false;
const resetGame = () => {
    turnO=true;
    enablebox();
    count=0;
    win=false;
    msgContainer.classList.add("hide");
    pX=0;
    pO=0;
    Compoptions = [0,1,2,3,4,5,6,7,8];
    playerX.innerText = `PlayerX ${pX}`;
    playerO.innerText= `PlayerO ${pO}`;
    UserS.innerText = `User ${pX}`;
    CompS.innerText= `Computer ${pO}`;
};

function RealWinner(){
    if(mode==="playerMode"){
        if(pX===3){
            msg.innerText =`Congratulations, Winner is PlayerX`;
            msgContainer.classList.remove("hide");
            pX=0;
            pO=0;
            playerX.innerText = `PlayerX ${pX}`;
            playerO.innerText= `PlayerO ${pO}`;
            disablebox();
        }else if(pO===3){
            msg.innerText =`Congratulations, Winner is PlayerO`;
            msgContainer.classList.remove("hide");
            pX=0;
            pO=0;
            playerX.innerText = `PlayerX ${pX}`;
            playerO.innerText= `PlayerO ${pO}`;
            disablebox();
        }
    }else if(mode==="CompMode"){
        if(pX===3){
            msg.innerText =`Congratulations, Winner is User`;
            msgContainer.classList.remove("hide");
            pX=0;
            pO=0;
            UserS.innerText = `User ${pX}`;
            CompS.innerText= `Computer ${pO}`;
            disablebox();
        }else if(pO===3){
            msg.innerText =`The, Winner is Computer`;
            msgContainer.classList.remove("hide");
            pX=0;
            pO=0;
            UserS.innerText = `User ${pX}`;
            CompS.innerText= `Computer ${pO}`;
            disablebox();
        }
    }
}


const disablebox = () =>{
    for(let box of boxes){
        box.disabled=true;
    }
};


const enablebox = () =>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};

const resetGameAgain = () =>{
    turnO=true;
    enablebox();
    Compoptions=[0,1,2,3,4,5,6,7,8];
    count=0;
    win=false;
    msgContainer.classList.add("hide");
}

const showWinner =(winner) =>{
    if(mode==="playerMode"){
        if(winner==="X"){
            pX++;
            playerX.innerText = `PlayerX ${pX}`;
        }else{
            pO++;
            playerO.innerText= `PlayerO ${pO}`;
        }
    }else if(mode==="CompMode"){
         if(winner==="X"){
            pX++;
            UserS.innerText = `User ${pX}`;
        }else{
            pO++;
            CompS.innerText= `Computer ${pO}`;
        }
    }
    resetGameAgain();
    RealWinner();
};


let Compoptions = [0,1,2,3,4,5,6,7,8];

let genCompChoice = ()=>{
    if(Compoptions.length==0){
        return -1;
    }
    let randomChoice=Math.floor(Math.random()*Compoptions.length);
    return Compoptions.splice(randomChoice,1)[0];
};

let removeCompChoice = (idx) =>{
    let pos=Compoptions.indexOf(idx);
    if(pos!==-1){
        Compoptions.splice(pos,1);
    }
};

boxes.forEach((box,index) => {
    box.addEventListener("click",() =>{
        if(mode==="playerMode"){
            startPlayerMode(box);
        }else if(mode==="CompMode"){
            startComputerMode(box,index);
        }
    })
})
// player mode

function startPlayerMode(box){

        count++;
        if(turnO){
            box.classList.add("box");
            box.classList.remove("next");
            box.innerText="X";
            turnO=false;
        }else{
            box.classList.add("next");
            box.classList.remove("box");
            box.innerText="O";
            turnO=true; 
        }
        box.disabled=true;
        
        checkWinner();
    
}

// computerMode

function startComputerMode(box,index){
 
            count++;
            box.classList.add("box");
            box.classList.remove("next");
            box.innerText="X";
            box.disabled=true;
       
            removeCompChoice(index);
            if(checkWinner()){
                return;
            }

          
            let choice=genCompChoice();
            if(choice!==-1){
                count++;
            boxes[choice].classList.add("next");
            boxes[choice].classList.remove("box");
            boxes[choice].innerText="O";
            boxes[choice].disabled=true;

            checkWinner();
        }
    
}
const checkWinner = () => {
    for(let pattern of winPattern){
        let pos1Val=boxes[pattern[0]].innerText;
        let pos2Val=boxes[pattern[1]].innerText;
        let pos3Val=boxes[pattern[2]].innerText;
       
        if(pos1Val!="" && pos2Val!="" && pos3Val!=""){
            if(pos1Val===pos2Val && pos2Val===pos3Val){
                count=0;
                win=true;
                showWinner(pos1Val);
                return true;
            }
        }
    }
    if(count==9&&win===false){
        drawGame();
        return true;
    }
    return false;
};

const drawGame = () =>{
    resetGameAgain();
}

newGame.addEventListener("click",Home);

resetbtn.addEventListener("click",resetGame);


function Home(){
    resetGame();
    mode = "";

    visibleGame.classList.add("hide");
    playerScore.classList.add("hide");
    CompScore.classList.add("hide");
    control.classList.add("hide");
    msgContainer.classList.add("hide");

    pc.classList.remove("hide");
}