import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../AuthContext/AuthContext";
import Swal from "sweetalert2";

const MyProducts = () => {
  const { user } = useContext(AuthContext);
  const [myBid, setMyBid] = useState([]);

  useEffect(() => {
    if (user?.email) {
      fetch(`http://localhost:5000/bids?email=${user.email}`)
        .then((res) => res.json())
        .then((data) => {
          setMyBid(data);
        });
    }
  }, [user?.email]);

  const handleDeleteBid = (_id) => {
    console.log(_id);
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:5000/bids/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            console.log(data);
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your bid has been deleted.",
                icon: "success",
              });
              const remainingBids = myBid.filter(bid => bid._id !== _id)
              setMyBid(remainingBids);
            }
          });
      }
    });
  };

  return (
    <div className="max-w-[1440px] mx-auto ">
      <h1 className="font-semibold text-4xl text-center my-6">
        My Bids : <span className="text-purple-500">{myBid.length}</span>
      </h1>
      <div className="overflow-x-auto">
        <table className="table bg-white mt-5">
          {/* head */}
          <thead>
            <tr>
              <th>SL No</th>
              <th>Buyer Name</th>
              <th>Product</th>
              <th>Bid Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* row 1 */}
            {myBid.map((bid, index) => (
              <tr key={bid._id}>
                <th>{index + 1}</th>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img
                          src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                          alt="Avatar Tailwind CSS Component"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold">{bid.buyer_name}</div>
                      <div className="text-sm opacity-50">United States</div>
                    </div>
                  </div>
                </td>
                <td>
                  Zemlak, Daniel and Leannon
                  <br />
                  <span className="badge badge-ghost badge-sm">
                    Desktop Support Technician
                  </span>
                </td>
                <td>{bid.bid_price}</td>
                <td>
                  {" "}
                  <div className="badge badge-accent text-white font-semibold">
                    {bid.status}
                  </div>
                </td>
                <th>
                  <button
                    onClick={() => handleDeleteBid(bid._id)}
                    className="btn btn-dash btn-error btn-xs"
                  >
                    Remove Bid
                  </button>
                </th>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyProducts;
