import React from 'react'

function Bouton({libelle, type ,action}) {
  return (
    <button type='button' className={`border rounded-2 px-8 ${type ==='decrement' ? 'bg-red-300 border-red-300 ' : 
        'bg-green-300 border-green-300 '}`} onClick={action}>{libelle}</button>
  )
}

export default Bouton