import React, { useEffect, useState } from 'react'

function Request() {
const [request, setRequest]= useState([]);

const GetRequest= async()=>{
const response = await fetch("http://localhost:3004/requests");
const data = await response.json();
setRequest(data)
}

  useEffect(()=>{
    GetRequest()
  }, [])
  return (
    <div>
      <table className='table w-full'>
        <thead>
              
            <tr className='border-b border-gray-600'>
              <th>Nom de l'enfant</th>
              <th>Prenom de l'enfant</th>
               <th>Nom du parent</th>
              <th>Prenomt</th>
              <th>STATUT</th>
              <th>ACTIONS</th>

            </tr>
          
        </thead>
        <tbody>
          {request.map(item=>(
            <tr className='border-b border-gray-600'>
              <td>{item.child.firstName}</td>
              <td>{item.child.lastName}</td>
               <td>{item.parent.firstName}</td>
              <td>{item.parent.lastName}</td>
              <td>STATUT</td>
              <td>ACTIONS</td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Request