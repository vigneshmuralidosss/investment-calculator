import React, { useState } from 'react'

export default function UserInput({invObj, invCalculator}) {
  // const [initialInv, setInitialInv] = useState(0);
  // const [annualInv, setAnnualInv] = useState(0);
  // const [expectedReturns, setExpectedReturns] = useState(0);
  // const [duration, setDuration] = useState(0);
  let invObject = invObj;
  return (
    <div className='input-group'>
        <div id='user-input'>
            <label id='label'>Initial Investment</label>
            <input id='input' type='number' value={invObject.initialInv} onChange={()=> invCalculator(event, 'initialInv')}/>
            <label id='label'>Annual Investment</label>
            <input id='input' type='number' value={invObject.annualInv} onChange={()=> invCalculator(event, 'annualInv')}/>
            <label id='label'>Expected Returns</label>
            <input id='input' type='number' value={invObject.expectedReturns} onChange={()=> invCalculator(event, 'expectedReturns')}/>
            <label id='label'>Duration</label>
            <input id='input' type='number' value={invObject.duration} onChange={()=> invCalculator(event, 'duration')}/>
            {console.log(invObject)}
        </div>
    </div>
  )
}
