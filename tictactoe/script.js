const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let currentPlayer = "X";

const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

cells.forEach(cell => {
    cell.addEventListener("click", () => {
        if(cell.textContent !== "") return;

        cell.textContent = currentPlayer;

        if(checkWinner()){
            statusText.textContent = currentPlayer + " Wins!";
            return;
        }

        currentPlayer = currentPlayer === "X" ? "O" : "X";
        statusText.textContent = "Player " + currentPlayer + " Turn";
    });
});

function checkWinner(){
    return winPatterns.some(pattern => {
        return pattern.every(index =>
            cells[index].textContent === currentPlayer
        );
    });
}

function resetGame(){
    cells.forEach(cell => cell.textContent = "");
    currentPlayer = "X";
    statusText.textContent = "Player X Turn";
}