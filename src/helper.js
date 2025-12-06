function generateTicket(length){
    let ticket = new Array(length)
    for(let i = 0 ; i<length ; i++){
        ticket[i] = Math.floor(Math.random()*10);
    }
    return ticket;
}

function winningCondition(ticket){
    let sum = ticket.reduce((sum, curr)=>sum+curr, 0)
    return sum;
}

export {generateTicket, winningCondition}