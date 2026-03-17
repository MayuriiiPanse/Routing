import React from 'react'
import { NavLink } from 'react-router-dom'


const Nav = () => {
  return (
    <div className='flex justify-center gap-10 p-5'>
      <NavLink className={(e)=>(e.isActive? "text-pink-400" : "")} to='/'>Home</NavLink>
      <NavLink className={(e)=>(e.isActive? "text-pink-400" : "")} to='/about'>About</NavLink>
      <NavLink className={(e)=>(e.isActive? "text-pink-400" : "")} to='/services'>Services</NavLink>
      <NavLink className={(e)=>(e.isActive? "text-pink-400" : "")} to='/product'>Product</NavLink>
    </div>
  )
}

export default Nav