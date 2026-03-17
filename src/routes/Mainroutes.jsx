import { Routes, Route } from 'react-router-dom'
import About from '../components/About'
import Home from '../components/Home'
import Services from '../components/Services'
import Product from '../components/Product'
import ProductDetails from '../components/ServiceDetails'
import ServiceDetails from '../components/ServiceDetails'
import ServiceUpdate from '../components/ServiceUpdate'

const Mainroutes = () => {
  return (
   <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/services' element={<Services />}>
           <Route path='/services/detail' element={<ServiceDetails />}/> 
           <Route path='/services/update' element={<ServiceUpdate />}/> 
        </Route>
        <Route path='/product' element={<Product />} />
        <Route path='/product/detail/:name' element={<ProductDetails />} />
      </Routes>
  )
}

export default Mainroutes