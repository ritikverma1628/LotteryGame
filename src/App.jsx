import Lottery from './Lottery'
import './App.css'

function App() {
  function winningCondition(ticket){
    return ticket.every((num)=>num===ticket[0])
  }
  return (
    <>
      <Lottery length={3} winningCondition={winningCondition}></Lottery>
    </>
  )
}

export default App
