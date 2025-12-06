import TicketNumber from "./TicketNumber"
import './Ticket.css'
export default function Ticket({ticket}){
    return (<>
        <div className="Ticket">
            {ticket.map((num,index)=>
                    <TicketNumber num={num} key={index}></TicketNumber>
            )}
        </div>

    </>)
}