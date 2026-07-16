// =====================================
// Sudoku Solver
// Part 1
// =====================================

const board = document.getElementById("board");

const message = document.getElementById("message");

const loadBtn = document.getElementById("loadBtn");

const solveBtn = document.getElementById("solveBtn");

const verifyBtn = document.getElementById("verifyBtn");

const clearBtn = document.getElementById("clearBtn");



// =====================================
// Sample Puzzle
// =====================================

let puzzle=[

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



// =====================================
// Create Board
// =====================================

function createBoard(){

    board.innerHTML="";



    for(let row=0;row<9;row++){

        for(let col=0;col<9;col++){

            const input=document.createElement("input");

            input.type="text";

            input.maxLength=1;

            input.classList.add("cell");



            // 3x3 Borders

            if(col%3===0)

                input.classList.add("leftBorder");



            if(row%3===0)

                input.classList.add("topBorder");



            if((col+1)%3===0)

                input.classList.add("rightBorder");



            if((row+1)%3===0)

                input.classList.add("bottomBorder");



            // Only allow 1-9

            input.addEventListener(

                "input",

                function(){

                    if(

                        this.value!=="" &&

                        !/^[1-9]$/.test(this.value)

                    ){

                        this.value="";

                    }

                }

            );



            board.appendChild(input);

        }

    }

}



// =====================================
// Load Puzzle
// =====================================

function loadPuzzle(){

    createBoard();



    const cells=document.querySelectorAll(".cell");



    let index=0;



    for(let row=0;row<9;row++){

        for(let col=0;col<9;col++){

            if(puzzle[row][col]!==0){

                cells[index].value=puzzle[row][col];

                cells[index].classList.add("fixed");

                cells[index].readOnly=true;

            }

            index++;

        }

    }



    message.innerHTML="Sample Loaded";

}



// =====================================
// Clear
// =====================================

clearBtn.onclick=function(){

    createBoard();

    message.innerHTML="Board Cleared";

};



// =====================================
// Load Button
// =====================================

loadBtn.onclick=function(){

    loadPuzzle();

};



// =====================================
// Initial Board
// =====================================

createBoard();
// =====================================
// Read Board
// =====================================

function getBoard(){

    const cells=document.querySelectorAll(".cell");

    let grid=[];

    let index=0;

    for(let row=0;row<9;row++){

        grid[row]=[];

        for(let col=0;col<9;col++){

            const value=cells[index].value;

            grid[row][col]=value==="" ? 0 : Number(value);

            index++;

        }

    }

    return grid;

}



// =====================================
// Display Board
// =====================================

function displayBoard(grid){

    const cells=document.querySelectorAll(".cell");

    let index=0;

    for(let row=0;row<9;row++){

        for(let col=0;col<9;col++){

            cells[index].value=grid[row][col];

            index++;

        }

    }

}



// =====================================
// Check Safe
// =====================================

function isSafe(grid,row,col,num){

    // Row

    for(let x=0;x<9;x++){

        if(grid[row][x]===num)

            return false;

    }

    // Column

    for(let x=0;x<9;x++){

        if(grid[x][col]===num)

            return false;

    }

    // 3x3 Box

    const startRow=row-row%3;

    const startCol=col-col%3;

    for(let i=0;i<3;i++){

        for(let j=0;j<3;j++){

            if(grid[startRow+i][startCol+j]===num)

                return false;

        }

    }

    return true;

}



// =====================================
// Backtracking
// =====================================

function solveSudoku(grid){

    for(let row=0;row<9;row++){

        for(let col=0;col<9;col++){

            if(grid[row][col]===0){

                for(let num=1;num<=9;num++){

                    if(isSafe(grid,row,col,num)){

                        grid[row][col]=num;

                        if(solveSudoku(grid))

                            return true;

                        grid[row][col]=0;

                    }

                }

                return false;

            }

        }

    }

    return true;

}



// =====================================
// Auto Solve
// =====================================

solveBtn.onclick=function(){

    let grid=getBoard();

    if(solveSudoku(grid)){

        displayBoard(grid);

        message.innerHTML="Sudoku Solved ✅";

    }

    else{

        message.innerHTML="No Solution Exists";

    }

};
// =====================================
// Remove Previous Highlights
// =====================================

function clearHighlights(){

    const cells=document.querySelectorAll(".cell");

    cells.forEach(cell=>{

        cell.classList.remove("invalid");

    });

}



// =====================================
// Verify Sudoku
// =====================================

verifyBtn.onclick=function(){

    clearHighlights();

    const cells=document.querySelectorAll(".cell");

    const grid=getBoard();



    // Check Rows

    for(let row=0;row<9;row++){

        let seen={};

        for(let col=0;col<9;col++){

            let num=grid[row][col];

            if(num===0) continue;

            if(seen[num]){

                message.innerHTML=

                "❌ Duplicate "+num+

                " found in Row "+(row+1);

                return;

            }

            seen[num]=true;

        }

    }



    // Check Columns

    for(let col=0;col<9;col++){

        let seen={};

        for(let row=0;row<9;row++){

            let num=grid[row][col];

            if(num===0) continue;

            if(seen[num]){

                message.innerHTML=

                "❌ Duplicate "+num+

                " found in Column "+(col+1);

                return;

            }

            seen[num]=true;

        }

    }



    // Check 3x3 Boxes

    for(let boxRow=0;boxRow<9;boxRow+=3){

        for(let boxCol=0;boxCol<9;boxCol+=3){

            let seen={};

            for(let row=0;row<3;row++){

                for(let col=0;col<3;col++){

                    let num=

                    grid[boxRow+row][boxCol+col];

                    if(num===0)

                        continue;

                    if(seen[num]){

                        message.innerHTML=

                        "❌ Duplicate "+num+

                        " found in 3×3 Box";

                        return;

                    }

                    seen[num]=true;

                }

            }

        }

    }



    // Check if Board is Complete

    for(let row=0;row<9;row++){

        for(let col=0;col<9;col++){

            if(grid[row][col]===0){

                message.innerHTML=

                "⚠ Sudoku is valid so far but incomplete.";

                return;

            }

        }

    }



    message.innerHTML=

    "✅ Valid Sudoku Solution";

};



// =====================================
// Reset Board
// =====================================

clearBtn.onclick=function(){

    createBoard();

    message.innerHTML="Board Cleared";

};