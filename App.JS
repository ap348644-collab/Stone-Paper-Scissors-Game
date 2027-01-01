let user = document.querySelector(".user");
let comp = document.querySelector(".comp");
let btn_msg = document.querySelector(".msg_container");
let choices = document.querySelectorAll(".choice");

let user_score = 0;
let comp_score = 0;

const Gencompchoice = () => {
  const total_choices = ["scissors", "paper", "stone"];
  let comp_choice = Math.floor(Math.random() * 3);
  return total_choices[comp_choice];
};

const Gamedraw = () => {
  btn_msg.innerText = "It was Draw";
  btn_msg.style.backgroundColor = "blue";
};

const userwin = (u, c) => {
  btn_msg.innerText = `You won! ${u} beats ${c}`;
  btn_msg.style.backgroundColor = "green";
  user_score++;
};

const compwin = (u, c) => {
  btn_msg.innerText = `You lost. ${c} beats ${u}`;
  btn_msg.style.backgroundColor = "red";
  comp_score++;
};

const showWinner = (userChoice, compChoice) => {
  if (userChoice == "scissors") {
    compChoice === "paper"
      ? userwin(userChoice, compChoice)
      : compwin(userChoice, compChoice);
  } else if (userChoice == "stone") {
    compChoice == "scissors"
      ? userwin(userChoice, compChoice)
      : compwin(userChoice, compChoice);
  } else if (userChoice == "stone") {
    compChoice == "paper"
      ? compwin(userChoice, compChoice)
      : userwin(userChoice, compChoice);
  }
};

const showScore = () => {
  comp.innerText = comp_score;
  user.innerText = user_score;
};

const playGame = (uchoice, cchoice) => {
  if (uchoice == cchoice) {
    Gamedraw();
  } else {
    showWinner(uchoice, cchoice);
    showScore();
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    let uChoice = choice.getAttribute("id");
    let cChoice = Gencompchoice();
    playGame(uChoice, cChoice);
  });
});
