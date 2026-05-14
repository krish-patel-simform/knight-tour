type Row = [number,number,number,number,number,number,number,number]

export type GameState = {
    boardState : [Row,Row,Row,Row,Row,Row,Row,Row],
    currentPosition : number,
    currentStep:number
}

export function isBoardRow(row:Row|number[]|undefined):row is Row
{
    return row?.length === 8 ? true:false
}