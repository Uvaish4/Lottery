import "./App.css";
import { sum } from "./helper";
import Lottery from "./Lottery";
import Ticket from "./Ticket";

function App() {

  let winCondition=(ticket)=>{
    // return sum(ticket) === 15;

    // Winning Condition No is started is 0.
    return ticket[0]===0;

    // For all same No equal to 15.
    // return ticket.every((num)=>num===ticket[0]);
  }

  return (
    <>
    <Lottery n={3}winCondition={winCondition} />
    </>
  );
}

export default App;
