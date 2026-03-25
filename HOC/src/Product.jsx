import React from 'react'
import Hoc from './HOC';


const Product = (props) => {
  console.log(props);
  return (
    <div>Product</div>
  )
}

export default Hoc(Product)