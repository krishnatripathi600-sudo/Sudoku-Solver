// ===============================
// Sudoku Solver
// Part 1
// ===============================

const board = document.getElementById("board");
const message = document.getElementById("message");

const samplePuzzle = [
    [5,3,0,0,7,0,0,0,0],
    [6,0,0,1,9,5,0,0,0],
    [0,9,8,0,0,0,0,6,0],
    [8,0,0,0,6,0,0,0,3],
    [4,0,0,8,0,3,0,0,1],
    [7,0,0,0,2,0,0,0,6],
    [0,6,0,0,0,0,2,8,0],
    [0,0,0,4,1,9,0,0,5],
    [0,0,0,0,8,0,0,7,9]
];

let cells = [];


// ===============================
// Create Sudoku Board
// ===============================

function createBoard(){

    board.innerHTML = "";
    cells = [];

    for(let row=0; row<9; row++){

        cells[row] = [];

        for(let col=0; col<9; col++){

            const input = document.createElement("input");

            input.type = "text";
            input.maxLength = 1;

            input.classList.add("cell");

            // Allow only numbers 1-9

            input.addEventListener("input",function(){

                this.value = this.value.replace(/[^1-9]/g,"");

            });

            // Thick vertical border

            if((col+1)%3===0 && col!==8){

                input.classList.add("right-border");

            }

            // Thick horizontal border

            if((row+1)%3===0 && row!==8){

                input.classList.add("bottom-border");

            }

            board.appendChild(input);

            cells[row][col]=input;

        }

    }

}

createBoard();


// ===============================
// Load Sample Puzzle
// ===============================

document.getElementById("sampleBtn").addEventListener("click",function(){

    for(let row=0; row<9; row++){

        for(let col=0; col<9; col++){

            if(samplePuzzle[row][col]===0){

                cells[row][col].value="";

            }

            else{

                cells[row][col].value=samplePuzzle[row][col];

            }

        }

    }

    message.innerHTML="Sample Loaded.";

});


// ===============================
// Clear Board
// ===============================

document.getElementById("clearBtn").addEventListener("click",function(){

    for(let row=0; row<9; row++){

        for(let col=0; col<9; col++){

            cells[row][col].value="";

        }

    }

    message.innerHTML="Board Cleared.";

});


// ===============================
// Convert Board to Array
// ===============================

function getBoard(){

    let grid=[];

    for(let row=0; row<9; row++){

        grid[row]=[];

        for(let col=0; col<9; col++){

            if(cells[row][col].value===""){

                grid[row][col]=0;

            }

            else{

                grid[row][col]=parseInt(cells[row][col].value);

            }

        }

    }

    return grid;

}

// ===============================
// Check if placing num is safe
// ===============================

function isSafe(grid, row, col, num) {

    // Check Row
    for (let x = 0; x < 9; x++) {

        if (grid[row][x] === num)
            return false;

    }

    // Check Column
    for (let x = 0; x < 9; x++) {

        if (grid[x][col] === num)
            return false;

    }

    // Check 3x3 Box

    let startRow = row - row % 3;
    let startCol = col - col % 3;

    for (let i = 0; i < 3; i++) {

        for (let j = 0; j < 3; j++) {

            if (grid[startRow + i][startCol + j] === num)
                return false;

        }

    }

    return true;

}



// ===============================
// Backtracking Algorithm
// ===============================

function solveSudoku(grid) {

    for (let row = 0; row < 9; row++) {

        for (let col = 0; col < 9; col++) {

            if (grid[row][col] === 0) {

                for (let num = 1; num <= 9; num++) {

                    if (isSafe(grid, row, col, num)) {

                        grid[row][col] = num;

                        if (solveSudoku(grid))
                            return true;

                        grid[row][col] = 0;

                    }

                }

                return false;

            }

        }

    }

    return true;

}



// ===============================
// Display Solution
// ===============================

function displayBoard(grid) {

    for (let row = 0; row < 9; row++) {

        for (let col = 0; col < 9; col++) {

            cells[row][col].value = grid[row][col];

        }

    }

}



// ===============================
// Solve Button
// ===============================

document.getElementById("solveBtn").addEventListener("click", function () {

    let grid = getBoard();

    if (solveSudoku(grid)) {

        displayBoard(grid);

        message.innerHTML = "Sudoku Solved Successfully!";

        message.style.color = "green";

    }

    else {

        message.innerHTML = "No Solution Exists!";

        message.style.color = "red";

    }

});