import React from 'react';
import { Link } from 'react-router';

const Product = ({product}) => {
    const {_id,title, image, price_max, price_min} = product;

     return (
   <div >
       <div className=" bg-white rounded-lg shadow-sm p-3">
      {/* Image or Placeholder */}
      {image ? (
        <img
          src={image}
          alt={title}
          className="w-full h-40 object-cover rounded-md"
        />
      ) : (
        <div className="bg-gray-200 w-full h-40 rounded-md"></div>
      )}

      {/* Details */}
      <div className="mt-3">
        <h3 className="text-sm font-semibold text-gray-800">{title}</h3>
        <p className="text-indigo-600 text-sm mt-1">${price_max}-{price_min}</p>

        <Link  to={`/productDetails/${_id}`}>
        <button
          
          className="mt-3 w-full border border-purple-400 text-purple-600 text-sm font-medium py-1.5 rounded-md hover:bg-purple-50 transition"
        >
          View Details
        </button>
        </Link>
      </div>
    </div>
   </div>
  );
};

export default Product;