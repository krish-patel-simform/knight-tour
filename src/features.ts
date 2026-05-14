import { gameState } from "./index.ts"
import { isBoardRow } from "./types.ts"
import { findNextPossibleMove } from "./utils.ts"

const gameAreaEle = document.querySelector<HTMLDivElement>('.game-area')

export function handleDomLoaded()
{
    if(gameAreaEle instanceof HTMLDivElement)
    {
        for(let i=0;i<8;i++)
        {
            for(let j=0;j<8;j++)
            {
                //create an box
                const box = document.createElement('div')
                box.classList.add('box')
                const iswhite = (i + j) % 2 == 0
                
                iswhite ? box.classList.add('box-white') : box.classList.add('box-green')

                //Apped the box 
                gameAreaEle.append(box)
            }
        }
    }
}

export function handleNextMove()
{
    console.log("Btn called")
    // find current Position
    const currentPosition = gameState.currentPosition;

    const row = Math.floor(currentPosition / 8);
    const col = currentPosition % 8;

    const possibleMoves = findNextPossibleMove(row,col)

    if(possibleMoves.length === 0)
    {
        console.log("All Path is Filled")
    }
    else
    {
        console.log(possibleMoves)
        const newRow = possibleMoves[0]?.newRow;
        const newCol = possibleMoves[0]?.newCol;
        //moved the knight

        //update the State
        if(newRow != undefined && newCol != undefined)
        {
            const boardRow = gameState.boardState[newRow]
            if(isBoardRow(boardRow))
            {
                gameState.currentStep +=1
                boardRow[newCol] = gameState.currentStep
            }
        }
    }

    
}