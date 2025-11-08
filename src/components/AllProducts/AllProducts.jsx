import React from 'react';
import RecentProducts from '../RecentProducts/RecentProducts';
import AllProduct from './AllProduct';

const allProductPromise = fetch('http://localhost:5000/products')
  .then(res => res.json())

const AllProducts = () => {
    return (
        <div>
            <AllProduct allProductPromise = {allProductPromise}></AllProduct>
        </div>
    );
};

export default AllProducts;