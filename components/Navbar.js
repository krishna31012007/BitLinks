import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <div className='bg-green-700 flex justify-between items-center px-4 py-3 text-white'>
        <div className="logo text-xl font-bold">BitLink</div>
        <ul className='flex gap-3 justify-center items-center'>
            <Link href="/">
                <li>Home</li>
            </Link>
            <Link href="/About">
                <li>About</li>
            </Link>
             <Link href="/Shorten">
                <li>Shorten</li>
            </Link>
            <Link href="/Contacts">
                <li>Contact</li>
            </Link>
            <li className='flex gap-3'>
                <Link href="/Shorten"><button className='border-1 border-green-300 px-4 py-1 rounded-2xl bg-green-800 hover:px-3 hover:font-bold'>Try Now</button></Link>
                <Link href="https://github.com/krishna31012007"><button className='border-1 border-green-300 px-4 py-1 rounded-2xl bg-green-800 hover:px-3 hover:font-bold'>Github</button></Link>
            </li>
        </ul>
    </div>
  )
}

export default Navbar
