// const playerOne = document.getElementById('player1');
// const playerTwo = document.getElementById('player2');
const resultOne = document.getElementById('result1');
const resultTwo = document.getElementById('result2');
const rollOneBtn= document.getElementById('roll1');
const rollTwoBtn = document.getElementById('roll2');
const winnner = document.getElementById('winner');


let player1Roll = null;
let player2Roll = null;

rollOneBtn.disabled = false;
rollTwoBtn.disabled = false;



function handleRoll(playerNumber){
    const roll =  Math.floor(Math.random() * 6) + 1;

    if(playerNumber === 1){
        player1Roll = roll;
        resultOne.textContent = roll;
        rollOneBtn.disabled = true;
        rollTwoBtn.disabled = false;
    }else{
        player2Roll = roll;
        resultTwo.textContent = roll;
        rollTwoBtn.disabled = true;
        rollOneBtn.disabled = false;
    }
    winnner.textContent = "";

    if(player1Roll !== null && player2Roll !== null){
        whoIswinner();
    }

}

function whoIswinner(){
    if(player1Roll=== player2Roll){
        winnner.textContent = "It's a tie!";
    }else if(player1Roll > player2Roll){
        winnner.textContent = "Player 1 wins!";
    }else {
        winnner.textContent = "Player 2 wins!";
    }
    rollOneBtn.disabled = true;
    rollTwoBtn.disabled = true;
    setTimeout(resetGame,2000);
}


function resetGame(){
    player1Roll = null;
    player2Roll = null;
    resultOne.textContent = "-";
    resultTwo.textContent = "-";
    winnner.textContent = "";
    rollOneBtn.disabled = false;
    rollTwoBtn.disabled = false;
}

rollOneBtn.addEventListener('click', () =>handleRoll(1));
rollTwoBtn.addEventListener('click', () => handleRoll(2));

// rollOneBtn.addEventListener('click', () => { 
//     alert(';ljdf')
// })