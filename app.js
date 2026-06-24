let userScore = 0;
let compScore = 0;
let drawScore = 0;

const selection = document.querySelector(".selection");
const userSelection = document.querySelector("#user");
const compSelection = document.querySelector("#comp");

const getUserScore = document.querySelector("#user-score");

const getCompScore = document.querySelector("#comp-score");

const getDrawScore = document.querySelector("#draw-score");

const btn = document.querySelector("#reset");

const choices = document.querySelectorAll(".choice");

const msg = document.querySelector("#msg");

const winSound = document.querySelector("#win");
const loseSound = document.querySelector("#lose");
const drawSound = document.querySelector("#draw");

let reset = ()=>{
    msg.innerText = "Play your move";
    msg.style.backgroundColor = "#4e6ba6" ;
    msg.style.color = "#fec89a";
    selection.classList.add("display")
};

const getCompChoice = () =>{
    const options = ["rock","paper","scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

const draw = ()=>{
    drawScore++;
    getDrawScore.innerText = drawScore;
    msg.innerText = "The Game was Draw! Play Again";
    msg.style.backgroundColor = "#385080";
    msg.style.color = "#fec89a";
    drawSound.currentTime = 0;
    drawSound.play();

}

let displaySelection = (userChoice,compChoice) =>{
        selection.classList.remove("display");
        userSelection.innerText =`Your choice : ${userChoice}`;
        compSelection.innerText = `Computer choice : ${compChoice}`;
}

const showWinner = (userWin) =>{
    if(userWin){
        userScore++;
        getUserScore.innerText = userScore;
        msg.innerText = `Congratulations! You Win`;
        msg.style.backgroundColor = " #82eb82";
        msg.style.color = "#e98227";
        winSound.currentTime = 0;
        winSound.play();

    }
    else{
        compScore++;
        getCompScore.innerText = compScore;
        msg.innerText = `oouww! You lose `;
        msg.style.backgroundColor = " #FF746C";
        msg.style.color = "#fec89a";
        loseSound.currentTime = 0;
        loseSound.play();

    }
}




const playGame = (userChoice) =>{
    const compChoice = getCompChoice();
    if (userChoice===compChoice){
        draw();
    }
    else{
        let userWin = true;
        if (userChoice === "rock"){
            userWin = compChoice ==="paper"? false : true ;
        }
        else if ( userChoice === "paper"){
            userWin = compChoice ==="scissors" ? false : true;
        }
        else{
            userWin = compChoice ==="rock" ? false :true;
        }
        showWinner(userWin);
    }
    displaySelection(userChoice,compChoice);
};

choices.forEach((choice) =>{
    choice.addEventListener("click",() =>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});

btn.addEventListener("click",()=>{
    getUserScore.innerText = 0;
    getCompScore.innerText = 0;
    getDrawScore.innerText = 0;
    compScore = 0;
    userScore = 0;
    drawScore = 0;
    reset();
})