import React from 'react'
import logo from '../assets/logo.png'
import { NavLink } from 'react-router-dom'
export default function Navbar() {
    return (
        <div className='flex bg-green-900 text-white justify-between h-20'>
            <div className='flex items-center gap-x-10'>
                <img className='h-[70px] rounded-full' src={logo} alt="" />
                <p className='text-2xl'>The <span className='font-bold border-b-2'>Helping</span> Hands</p>
            </div>
             <div className='flex items-center gap-x-36 cursor-pointer' >
           <NavLink to='/'>Home</NavLink>
            <NavLink to='/about'>About</NavLink>
             <NavLink to='/joinus'>Join Us</NavLink>
             <button className='mr-4 bg-white text-green-900 p-2 rounded-2xl items-center'>Sign Up</button>
         </div>
        </div>
    )
}
