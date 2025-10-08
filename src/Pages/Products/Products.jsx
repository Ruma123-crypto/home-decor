import React, { useState } from 'react';
import useProducts from '../../Hook/useProducts';
import { Link } from 'react-router';
import ProductCard from '../../Components/ProductCard/ProductCard';

const Products = () => {
    const { products} =useProducts()
   const [search,setSearch]=useState('');
   const term=search.trim().toLowerCase()
   const searchProduct=term?
   products.filter(product => product.name.toLowerCase().includes(term)):
   products

   
    return (
        <div>
      <div className='flex justify-between py-5 items-center'>
        <h1 className='text-3xl font-semibold'>Featured Products <span className='text-sm font-normal'>({products.length})Product Found</span></h1>
         <label className='input'>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            type='search'
            placeholder='Search Products'
          />
        </label>
      </div>
     
       {
         <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
          {searchProduct.map(product => (
            
           
            <ProductCard key={product.id} product={product}></ProductCard>
          ))}
        </div>
       }
     
    </div>
    );
};

export default Products;