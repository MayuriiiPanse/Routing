import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useParams } from 'react-router-dom'

const ProductDetails = () => {
  const navigate = useNavigate()
  const params = useParams()
  console.log(params)
  return (
    <div>
      <h1 className='text-4xl font-bold mb-5'>Product Details</h1>
      <p className='mb-5'>Here you can find more information about the product.</p>
      <button onClick={() => navigate(-1)} className='bg-white text-black px-4 py-2 rounded'>Go Back</button>
    </div>
  )
}

export default ProductDetails