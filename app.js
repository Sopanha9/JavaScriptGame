const char = document.getElementById('letter');
const circle = document.getElementById('circle');

// char.innerText = 'B';

let randomChar = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

// for(let i in randomChar){
//     let newRandomChar = Math.floor(Math.random() * randomChar.length)
// }

let currentChar = newRandomChar(randomChar);
char.textContent = currentChar;


function newRandomChar(randoms){
    let newRandomChar = Math.floor(Math.random() * randoms.length)
    return randoms[newRandomChar];
}

function flashColor(colorType){
    circle.classList.remove('correct', 'incorrect');
    circle.classList.add(colorType);

    setTimeout(() => {
        circle.classList.remove(colorType);
    } ,600);
}

// flashColor('correct'); testing

function handleKeyPress(pressedKey){
    console.log('You pressed ' + pressedKey);
    // flashColor('correct'); 

    if(pressedKey.toUpperCase() !== currentChar){
        flashColor('incorrect');
        return;
    }
    
    if(pressedKey.toUpperCase() === currentChar){
        flashColor('correct');
        currentChar = newRandomChar(randomChar);
        char.textContent = currentChar;
    }else {
        flashColor('incorrect');
    }
}


document.addEventListener('keydown', (e)=> {
    handleKeyPress(e.key)
})