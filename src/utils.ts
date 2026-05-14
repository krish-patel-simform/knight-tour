import { gameState } from "./index.ts";
import { isBoardRow } from "./types.ts";

export function findNextPossibleMove(row:number,col:number)
{
    const possibleMoves:{newRow:number,newCol:number}[] = []
    let newRow = row;
    let newCol = col;

    //*Check for Left 1
    newRow = row+1;
    newCol = col-2
    if(isValidMove(newRow,newCol))
    {
        possibleMoves.push({newRow,newCol})
    }

    //^Left 2
    newRow = row-1;
    newCol = col-2;
    if(isValidMove(newRow,newCol))
    {
        possibleMoves.push({newRow,newCol})
    }

    //*Check for right 1
    newRow = row+1
    newCol = col+2;
    if(isValidMove(newRow,newCol))
    {
        possibleMoves.push({newRow,newCol})
    }
    //^ right 2
    newRow = row-1;
    newCol = col+2;
    if(isValidMove(newRow,newCol))
    {
        possibleMoves.push({newRow,newCol})
    }

    //* check for top possibility 1
    newRow = row-2;
    newCol = col-1;
    if(isValidMove(newRow,newCol))
    {
        possibleMoves.push({newRow,newCol})
    }

    //^check for top possibility 2
    newRow = row-2;
    newCol = col+1;
    if(isValidMove(newRow,newCol))
    {
        possibleMoves.push({newRow,newCol})
    }

    //* check for bottom possibility 1
    newRow = row+2;
    newCol = col-1;
    if(isValidMove(newRow,newCol))
    {
        possibleMoves.push({newRow,newCol})
    }

    //^ Check for bottom possibility 2
    newRow = row+2;
    newCol = col+1;
    if(isValidMove(newRow,newCol))
    {
        possibleMoves.push({newRow,newCol})
    }

    return possibleMoves;
}

function isValidMove(row:number,col:number)
{
    const boardRow = gameState.boardState[row];
    if(isBoardRow(boardRow))
    {
        return row>=0 && row<=8 && col>=0 && col<=8 && !boardRow[col]
    }
    return false;
}

function render(row:number,col:number)
{   
    // knight
}