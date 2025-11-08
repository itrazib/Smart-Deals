import React, { use } from 'react';
import Product from '../RecentProducts/Product';

const AllProduct = ({allProductPromise}) => {
    const products = use(allProductPromise)
    return (
        <div className='max-w-[1440px] mx-auto'>
            <h1 className='text-center text-4xl font-bold my-5'>All <span className='text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600'>Products</span></h1>

             <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                {
                    products.map(product => <Product product={product}></Product>)
                }
             </div>
        </div>
    );
};

export default AllProduct;