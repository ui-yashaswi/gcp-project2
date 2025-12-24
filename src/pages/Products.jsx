import React from 'react'
import { useState,useEffect } from 'react'

const Products = () => {

    const [products, setProducts] = useState([]);
    useEffect(()=>{
        fetch("https://dummyjson.com/products")
          .then((res) => res.json())
          .then((data)=>{
            setProducts(data.products);
            console.log(data.products)
          })
          .catch((error)=>{console.log(error)})
          ;
    },[])
  return products.map((items) => (
      <div
        key={items.id}
        className="p-6 my-20  flex flex-col   gap-3 border border-green-300 w-[18vw] rounded-md bg-green-50"
      >
        <h1 className="text-green-500  font-bold"> {items.title}</h1>
        <p className="text-zinc-500   text-xs">{items.description}</p>
        <p className="text-zinc-700 font-semibold text-xs">{items.category}</p>
      </div>
  ));
}

export default Products