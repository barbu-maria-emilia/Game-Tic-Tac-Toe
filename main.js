const cells = document.querySelectorAll(".cell");
const message = document.getElementById("message");
const resetBtn = document.getElementById("resetBtn");

let currentPlayer = "X";
let gameOver = false;


const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

message.textContent = "Să începem jocul! Este rândul lui " + currentPlayer;

function checkWinner() {
  for (let combination of winningCombinations) {
    const [a, b, c] = combination;
    if (
      cells[a].textContent !== "" &&
      cells[a].textContent === cells[b].textContent &&
      cells[a].textContent === cells[c].textContent
    ) {
      cells[a].style.background = "lightgreen";
      cells[b].style.background = "lightgreen";
      cells[c].style.background = "lightgreen";
      return cells[a].textContent;
    }
  }
  return null;
}

function isBoardFull() {
  return [...cells].every(cell => cell.textContent !== "");
}

cells.forEach(cell => {
  cell.addEventListener("click", () => {
    if (cell.textContent === "" && !checkWinner() && !gameOver) {
      cell.textContent = currentPlayer;
      const winner = checkWinner();

      if (winner) {
        message.textContent = winner + " a câștigat!";
        message.style.color = "green";
        resetBtn.style.display = "block";
        gameOver = true;
      } else if (isBoardFull()) {
        message.textContent = "Remiză!";
        message.style.color = "red";
        resetBtn.style.display = "block";
        gameOver = true;
      } else {
        currentPlayer = currentPlayer === "X" ? "0" : "X";
      }
    }
  });
});

resetBtn.addEventListener("click", () => {
  cells.forEach(cell => {
    cell.textContent = "";
    cell.style.background = ""; 
  });
  message.textContent = "";
  resetBtn.style.display = "none";
  currentPlayer = "X";
  gameOver = false;
});
