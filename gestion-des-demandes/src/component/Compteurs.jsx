import React, { useState } from 'react'

function Compteurs(props) {
    const {initial} = props
    const[value, setValue]=useState(initial)
    const decrement = ()=>{
        setValue (value + 1) 
    }

       const increment = ()=>{
        setValue (value - 1) 
    }
  return (
    <div>
        <p>valeur:{value}</p>
    <button type='button' onClick={()=>decrement()}>+</button>
    <button type='button' onClick={()=>increment()}>-</button>
    </div>
  )
}

export default Compteurs