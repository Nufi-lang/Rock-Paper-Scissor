let scores =JSON.parse(localStorage.getItem('score'));

if(!scores){
  scores = {
    wins : 0,
    looses : 0,
    ties : 0
  };
}
updateScoreElement();

let randomNumber = Math.random();
let computerMove = '';
let result = '';

console.log(JSON.parse(localStorage.getItem('score')));

let isAutoPlaying = false;
let intervalId;
function autoPlay(){
    if(!isAutoPlaying){
      intervalId = setInterval(function(){
      const playerMove = pickComputerMove();
      playGame(playerMove);
    },1000);
    isAutoPlaying = true;
  }else{
    clearInterval(intervalId);
    isAutoPlaying = false;
  }
}

document.querySelector('.js-rock-button').addEventListener('click',() => {
  playGame('rock');
});

document.querySelector('.js-paper-button').addEventListener('click',() => {
  playGame('paper');
});

document.querySelector('.js-scissors-button').addEventListener('click',() => {
  playGame('scissors');
});

document.querySelector('.js-reset-button').addEventListener('click',() => {
  scores.wins = 0;
  scores.looses = 0;
  scores.ties = 0;
  localStorage.removeItem('scores');
  updateScoreElement();
});


document.querySelector('.js-autoplay-button').addEventListener('click',() => {
  autoPlay();
});

document.body.addEventListener('keydown',(event) => {
  if(event.key === 'r'){
    playGame('rock');
  }else if(event.key === 'p'){
    playGame('paper');
  }else if(event.key === 's'){
    playGame('scissors');
  }
  
});

/*
document.body.addEventListener('keydown',(event) => {
  if(event.key === 'p'){
    playGame('paper');
  }
});
*/

function playGame(playerMove){
  const computerMove = pickComputerMove();
  document.querySelector('.js-moves').innerHTML = `You <img src="images/${playerMove}-emoji.png" class="css-move-icon"> <img src="images/${computerMove}-emoji.png" class="css-move-icon"> Computer`;
  if(playerMove === 'scissors'){
    if(computerMove === 'rock'){
      result = 'You loose';
    }else if(computerMove === 'paper'){
      result = 'You win';
    }else{
      result = 'Tie';
      }
  }else if(playerMove === 'paper'){
    if(computerMove === 'rock'){
      result = 'You win';
    }else if(computerMove === 'paper'){
      result = 'Tie';
    }else if(computerMove === 'scissors'){
      result = 'You loose';
    }
  }else if(playerMove === 'rock'){
    if(computerMove === 'rock'){
      result = 'Tie';
    }else if(computerMove === 'paper'){
      result = 'You loose';
    }else if(computerMove === 'scissors'){
      result = 'You win';
    }
  }
  document.querySelector('.js-result').innerHTML = result;
  if(result === 'You win'){
    scores.wins +=1;
  } else if(result === 'You loose'){
    scores.looses +=1;
  }else if(result === 'Tie'){
    scores.ties +=1;
  }

  localStorage.setItem('score',JSON.stringify(scores));

  updateScoreElement();
  
  /*alert(`You picked ${playerMove}.Computer picked ${computerMove}. ${result}
Wins: ${scores.wins}, Losses:${scores.looses}, Ties: ${scores.ties}`);*/
}

function updateScoreElement(){
  document.querySelector('.js-score').
    innerHTML = `Wins: ${scores.wins}, Losses:${scores.looses}, Ties: ${scores.ties}`;
}

function pickComputerMove(){
  if(randomNumber >=0 && randomNumber <=1/3){
    computerMove = 'rock';
  }else if(randomNumber >=1/3 && randomNumber < 2/3){
    computerMove = 'paper';
  }else if(randomNumber >=2/3 && randomNumber <= 1){
    computerMove = 'scissors';
  }
  return computerMove;
}