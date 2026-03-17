import React from 'react'
import { useNavigate } from 'react-router-dom'


const ServiceUpdate = () => {
  const navigate = useNavigate()
  
  return (
    <div>
      <h1 className='text-4xl font-bold mb-5'>Service Update</h1>
      <p className='mb-5'>Choose us to update your services...</p>
      <button onClick={() => navigate(-1)} className='bg-white text-black px-4 py-2 rounded'>Go Back</button>
    </div>
  )
}

export default ServiceUpdate