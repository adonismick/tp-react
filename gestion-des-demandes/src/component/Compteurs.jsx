import React, { useState } from 'react'
import Bouton from './bouton'

function Compteurs(props) {
    const {initial} = props
    const[value, setValue]=useState(initial)
    const increment = ()=>{
        setValue (value + 1) 
    }

       const decrement = ()=>{
        setValue (value - 1) 
    }
  return (
    <div className="text-3xl font-bold underline ">
      <p>valeur:{value}</p>
      <p> 
       <Bouton libelle={"-"} action={decrement} type="decrement"/> 
       <Bouton libelle={"+"} action={increment} type="increment"/> 
       </p>
  
    </div>
  )
}

export default Compteurs