import React, { useEffect, useState } from 'react'
import { div, title } from 'framer-motion/client'
import Navbar from './Navbar'

const Product = () => {
    const[product , setProduct] = useState([])
    const getProduct = async() =>{
        try {
            const responce = await fetch('https://dummyjson.com/products')
            const data = await responce.json()
        setProduct(data.products)
        }
        catch(err) {
            console.err(err);
            
        }
    }
    useEffect(() => {
        getProduct()
    },[])
  return (
<div>
         <div className="flex flex-wrap justify-center mt-12 gap-8">
            {product.map((item) => (
                <div
                    key={item.id}
                    className="card bg-base-100 w-96 shadow-sm shadow-primary"
                >
            <figure>
                <img src={item.thumbnail} alt="Shoes" />
            </figure>
          <div className="card-body">
                <h2 className="card-title">{item.title}</h2>
                <p>{item.description}</p>
            <div className="flex items-center w-full justify-between">
              <p className=" w-max">{item.stock}</p>
              <p className=" w-max text-end">{item.price} $</p>
            </div>
                <div className="card-actions justify-end">
                    <button className="btn btn-primary">Buy Now</button>
                </div>
          </div>
        </div>
      ))}
      </div>
</div>
  )
}

export default Product
