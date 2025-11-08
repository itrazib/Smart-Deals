import React, { useEffect, useRef, useState } from "react";
import { Navigate, useLoaderData, useNavigate } from "react-router";
import Modal from "../Modal/Modal";

const ProductDetails = () => {
  const product = useLoaderData();
  const Navigate = useNavigate();
  const [bids, setBids] = useState([]);
  const bidModalRef = useRef();
  console.log(product);
  const {
    _id,
    image,
    description,
    condition,
    title,
    usage,
    price_max,
    price_min,
    category,
    created_at,
    seller_contact,
    seller_name,
    email,
    status,
    location,
  } = product;

  const handleBidModal = () => {
    bidModalRef.current.showModal();
  };

  useEffect(() => {
    fetch(`http://localhost:5000/products/bids/${_id}`)
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setBids(data);
      });
  }, []);

  return (
    <>
      <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4">
        {/* Back Button */}
        <div className="w-full max-w-[1440px] mb-4">
          <button
            onClick={() => Navigate("/")}
            className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-2"
          >
            ← Back To Products
          </button>
        </div>

        {/* Main Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-[1440px] ">
          {/* Left: Image & Description */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <div>
              <img
                className="w-full h-64 bg-gray-200 rounded-lg mb-6 flex items-center justify-center text-gray-400 text-xl"
                src={image}
                alt=""
              />
            </div>

            <h2 className="text-lg font-semibold mb-4">Product Description</h2>
            <div className="text-sm text-gray-600 mb-2 flex justify-between border-b p-2 border-gray-400">
              <div>
                <span className="font-medium text-gray-800">Condition:</span>{" "}
                <span className="text-indigo-600 font-semibold">
                  {condition}
                </span>
              </div>
              <div>
                <span className="font-medium text-gray-800">Usage Time:</span>{" "}
                <span className="text-indigo-600 font-semibold">{usage}</span>
              </div>
            </div>

            <p className="text-gray-700 text-sm leading-relaxed">
              {description}
            </p>
          </div>

          {/* Right: Details & Seller Info */}
          <div className="flex flex-col gap-6">
            {/* Product Title */}
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">{title}</h1>
              <span className="text-sm text-purple-600 font-medium">
                {category}
              </span>

              <p className="text-2xl font-semibold text-green-600 mt-3">
                {price_max} - {price_min}
              </p>
              <p className="text-sm text-gray-500">Price starts from</p>
            </div>

            {/* Product Details */}
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h2 className="text-lg font-semibold mb-3">Product Details</h2>
              <p className="text-sm text-gray-700">
                <span className="font-medium">Product ID:</span> {_id}
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-medium">Posted:</span> {created_at}
              </p>
            </div>

            {/* Seller Information */}
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h2 className="text-lg font-semibold mb-3">Seller Information</h2>

              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 rounded-full bg-gray-200"></div>
                <div>
                  <p className="font-semibold">{seller_name}</p>
                  <p className="text-sm text-gray-500">{email}</p>
                </div>
              </div>

              <p className="text-sm text-gray-700">
                <span className="font-medium">Location:</span> {location}
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-medium">Contact:</span> {seller_contact}
              </p>

              <p className="mt-2">
                <span className="text-sm font-medium text-gray-800">
                  Status:
                </span>{" "}
                <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-medium">
                  {status}
                </span>
              </p>
            </div>

            {/* Button */}
            <button
              onClick={handleBidModal}
              className="mt-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-xl transition"
            >
              I Want Buy This Product
            </button>

            {/* Open the modal using document.getElementById('ID').showModal() method */}

            <Modal
              bids={bids}
              setBids={setBids}
              status={status}
              id={_id}
              bidModalRef={bidModalRef}
            ></Modal>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto mb-5">
        <h1 className="text-5xl font-semibold ">
          Bids for this Products :{" "}
          <span className="text-purple-500">{bids.length}</span>
        </h1>
      </div>

      <div className="overflow-x-auto max-w-[1440px] mx-auto">
        <table className="table bg-white mb-5">
          {/* head */}
          <thead>
            <tr>
              <th>SL No</th>
              <th>Product</th>
              <th>Seller</th>
              <th>Bid Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {/* row 1 */}
            {bids.map((bid, index) => (
              <tr>
                <th>{index + 1}</th>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img
                          src={bid.buyer_image}
                          alt="Avatar Tailwind CSS Component"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold">{title}</div>
                      <div className="text-sm opacity-50">{price_max}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="font-semibold">{bid.buyer_name}</span>
                  <br />
                  <span className="">{bid.buyer_email}</span>
                </td>
                <td>{bid.bid_price}</td>
                <th>
                  <button className="btn btn-dash btn-success btn-xs mr-2">
                    Accept Offer
                  </button>
                  <button className="btn btn-dash btn-warning btn-xs">
                    Reject Offer
                  </button>
                </th>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default ProductDetails;
