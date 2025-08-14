let button = document.querySelectorAll(".box");
let resetButton = document.querySelector("#rest-btn");
let newGameButton = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],    
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

button.forEach((box) => {
    box.addEventListener("click", () => {
        // console.log("box is clicked");
        if(turnO){
            box.innerText = "O";
            turnO = false;
        }
        else{
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;
        checkWin();
    });
});

const resetGame = () => {   
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
}

const disabledBoxes = () => {
   for(let box of button){
       box.disabled = true;
   }
}

const enableBoxes = () => {
   for(let box of button){
       box.disabled = false;
       box.innerText = "";
   }
}

const showWinner = (winner) => {
    msg.innerText = `Congratulations! winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disabledBoxes();
    enableBoxes();
}

const checkWin = () => {
    for(let pattern of winPatterns){
        let pos1val = button[pattern[0]].innerText;
        let pos2val = button[pattern[1]].innerText;
        let pos3val = button[pattern[2]].innerText;
        if(pos1val != "" && pos2val !== "" && pos3val !== ""){
            if(pos1val === pos2val && pos2val === pos3val){
                console.log("winner", pos1val);
                showWinner(pos1val);
            }
        }
    }
};

newGameButton.addEventListener("click", resetGame);
resetButton.addEventListener("click", resetGame);