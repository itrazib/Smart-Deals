import React, { useContext } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../AuthContext/AuthContext";

const Modal = ({ bidModalRef, id, status, setBids, bids }) => {
    const {user} = useContext(AuthContext)
   const  handleModal = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const bidPrice = e.target.bidPrice.value;
    const contact = e.target.contact.value;
    const image = e.target.image.value;
    console.log(name, email, bidPrice, contact, image);

    const newBid = {
      productId: id,
      status: status,
      buyer_name: name,
      buyer_contact: contact,
      buyer_email: email,
      buyer_image: image,
      bid_price: bidPrice
    };
    console.log(newBid)

    fetch("http://localhost:5000/bids", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newBid)
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Your bid has been placed",
            showConfirmButton: false,
            timer: 1500,
          });

          newBid._id = data.insertedId;
          const newBids = [...bids, newBid]
          setBids(newBids)
          bidModalRef.current.close()
        }
      });

    //    bidModalRef.current.close()
  };
  return (
    <dialog ref={bidModalRef} className="modal modal-bottom sm:modal-middle">
      <div className="modal-box rounded-xl">
        {/* Modal Title */}
        <h2 className="text-xl font-semibold text-center text-indigo-600 mb-4 border-b-2 border-indigo-500 pb-2">
          Give Seller Your Offered Price
        </h2>

        {/* Offer Form */}
        <form onSubmit={(e) => handleModal(e)} method="dialog" className="space-y-5">
          {/* Buyer Name + Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">
                Buyer Name
              </label>
              <input
                type="text"
                name="name"
                placeholder="Your name"
                defaultValue={user.displayName}
                readOnly
                className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">
                Buyer Email
              </label>
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                defaultValue={user.email}
                readOnly
                className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
          </div>

          {/* Buyer Image URL */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Buyer Image URL
            </label>
            <input
              type="url"
              name="image"
              placeholder="https://...your_img_url"
              defaultValue={user.photoURL}
              className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Price */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Place your Price
            </label>
            <input
              type="text"
              name="bidPrice"
              placeholder="e.g. Artisan Roasters"
              className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Contact Info */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Contact Info
            </label>
            <input
              type="text"
              name="contact"
              placeholder="e.g. +1-555-1234"
              className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-4">
            {/* Cancel Button — closes modal */}
            <button
              type="button"
              onClick={() => bidModalRef.current.close()}
              className="border border-purple-500 text-purple-600 px-5 py-2 rounded-md text-sm font-medium hover:bg-purple-50"
            >
              Cancel
            </button>

            {/* Submit Bid */}
            <button
              type="submit"
              className="bg-purple-600 text-white px-5 py-2 rounded-md text-sm font-medium hover:bg-purple-700"
            >
              Submit Bid
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
};

export default Modal;
