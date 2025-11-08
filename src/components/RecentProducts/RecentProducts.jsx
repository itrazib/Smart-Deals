import React, { use } from 'react';
import Product from './Product';
import { Navigate, useNavigate } from 'react-router';

const RecentProducts = ({recentPromise}) => {
    const products = use(recentPromise)
    const Navigate = useNavigate()
   

    const handleShowAll = () => {
        console.log('clicks')
        Navigate('/allProducts')
    }
    return (
        <div className='max-w-[1440px] mx-auto '>
             <h1 className='text-center text-4xl font-bold my-5'>Recent <span className='text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600'>Products</span></h1>

             <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                {
                    products.map(product => <Product product={product}></Product>)
                }
             </div>
             <div onClick={handleShowAll} className='flex justify-center my-5'>
                <button  className='bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-2 py-1 rounded-xl '>Show All</button>
             </div>
            
        </div>
    );
};

export default RecentProducts;