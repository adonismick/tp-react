import React from 'react'
import { Link, Links } from 'react-router-dom'

function Header() {
  return (
    <nav className='flex items-end justify-between p-4 my-4 text-lg bg-lime-50 text-muted'>
        <Link to={'/'}>Demandes</Link>
        <ul className='flex gap-3'>
            <li>
                <Link className='text-blue-700' to={'requests'}>Afficher</Link>
            </li>

            <li>
                <Link className='text-blue-700' to={'requests/new'}>Creer</Link>
            </li>
        </ul>
    </nav>
  )
}

export default Header