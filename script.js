const moves = ["rock", "paper", "scissors"];
let comMove = "";
let computerPt = 0;
let myPt = 0;
let ties = 0;

function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}
let result = (move) =>  {return `You choose: <strong>${capitalize(move)}</strong> -- Computer choose: <strong>${capitalize(comMove)}</strong>`};
let outputBoxes = document.getElementsByClassName('output-box');
let final = document.getElementsByClassName('final');
let gamePlay = (move) => {
comMove = moves[Math.floor(Math.random()*3)];

if(move === comMove){ties++;;
outputBoxes[0].innerHTML = result(move);
outputBoxes[1].innerHTML = `<p style = 'color:skyblue'>🤝It's a tie this time.</p>`
}
else if((move === "paper" && comMove === "rock") || (move === "scissors" && comMove === "paper") || (move === "rock" && comMove === "scissors")) {myPt++;
outputBoxes[0].innerHTML = result(move);
outputBoxes[1].innerHTML = `<p style = 'color:lime'>🎉You won in this round.🎉</p>`;
}
else {computerPt++;
outputBoxes[0].innerHTML = result(move);
outputBoxes[1].innerHTML = `<p style = 'color:red'>💀You lost in this round.💀</p>`;
}

final[0].innerHTML = `Wins: <b>${myPt}</b> | Losses: <b>${computerPt}</b> | Ties: <b>${ties}</b>`;
}
function resetGame(){
computerPt = 0;
myPt = 0;
ties = 0;
outputBoxes[0].innerHTML = ''
outputBoxes[1].innerHTML = '';
final[0].innerHTML = "Wins: -- | Losses: -- | Ties: --";

}