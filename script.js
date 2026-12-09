const options = ["rock", "paper", "scissors"];
let myChoice = "";
let computerChoice = "";
let computerPt = 0;
let myPt = 0;
for (let i=1; i <=5; i++){
myChoice = prompt("Your Choice: ");
computerChoice = options[Math.floor(Math.random()*3)];
console.log(`Attempt: ${i}`);
if((myChoice === "paper" && computerChoice === "rock") || (myChoice === "scissors" && computerChoice === "paper") || (myChoice === "rock" && computerChoice === "scissors"))myPt++;
else if(myChoice === computerChoice){}
else computerPt++;
console.log(`Your Choice: ${myChoice} -- Computer's Choice: ${computerChoice}`)
if(myChoice === computerChoice) console.log("This round is a tie");
console.log(`Your Points: ${myPt} -- Computer's Points: ${computerPt}`);
}

if(computerPt === myPt)console.log("No one has won. It's finally a tie");
else if(computerPt > myPt)console.log("Sorry You Lost the Game. Computer has won.");
else if(myPt > computerPt)console.log("Congratulations! Hurrah! you won.");