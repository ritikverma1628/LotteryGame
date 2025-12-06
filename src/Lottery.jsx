import { useState } from "react"
import Ticket from "./Ticket"
import { generateTicket, winningCondition } from "./helper"


export default function Lottery({length, winningCondition}){
    let [ticket, setTicket] = useState(generateTicket(length))
    let hasWon = winningCondition(ticket)

    function generateNewTicket(){
        setTicket(generateTicket(length))
    }
    return (
        <>
        
        <h1>Lottery Game!</h1>
        <Ticket ticket={ticket}></Ticket><br />
        <button onClick={generateNewTicket}>BUY TICKET</button>
        {hasWon?<h3>Congratulations, you have won the lottery!</h3>:null}
        
        </>
    )
}