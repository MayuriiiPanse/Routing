import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Outlet } from 'react-router-dom'
const Services = () => {
  const navigate = useNavigate()
  return (
    <div>
      <h1>Service Detail</h1>
      <button onClick={() => navigate('/services/detail')} className='bg-white text-black px-4 py-2 rounded mb-5 mr-4'>More Services</button>
       <button onClick={() => navigate('/services/update')} className='bg-white text-black px-4 py-2 rounded mb-5 mr-4'>Update Services</button>
      <br />
      <hr />
      <Outlet />
    </div>
  )
}

export default Services