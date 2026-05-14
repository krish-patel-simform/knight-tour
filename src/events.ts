import { handleDomLoaded, handleNextMove } from "./features.ts";

const nextMoveEle = document.querySelector<HTMLButtonElement>('.next-move')

document.addEventListener('DOMContentLoaded',handleDomLoaded)

if(nextMoveEle instanceof HTMLButtonElement)
{
    nextMoveEle.addEventListener('click',handleNextMove)
}
