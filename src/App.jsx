import { useState } from "react";
import Header from "./components/Header"
import Results from "./components/Results"
import UserInput from "./components/UserInput"

function App() {

  const [invObject, setInvObject] = useState({initialInv : 0, annualInv : 0, expectedReturns : 0, duration : 0})

  function handleonChangeEvent(event, fieldValue){
    setInvObject(prev=> 
    ({...prev, [fieldValue] :(event.target.value)}))
  }
  return (
    <>
      <Header />
      <UserInput invObj={invObject} invCalculator={handleonChangeEvent}/>
      <Results invObj={invObject}/>
    </>
  )
}

export default App
