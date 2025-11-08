import React, { useContext } from "react";
import { Link, Links, NavLink } from "react-router";
import { AuthContext } from "../AuthContext/AuthContext";

const Navbar = () => {
  const { user, loading, userSignOut } = useContext(AuthContext);


if (loading) {
    return <p>Loading.....</p>;
  }

const handleSignOut = () => {
  userSignOut()
  .then(result => {
    console.log(result)
  })
  .catch(err => {
    console.log(err.message)
  })
}

  const links = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/allProducts">All Products</NavLink>
      </li>

      {user && (
        <>
          <li>
            <NavLink to="/myProducts">My Products</NavLink>
          </li>
          <li>
            <NavLink to="/myBids">My Bids</NavLink>
          </li>
        </>
      )}
    </>
  );

  
  return (
    <div className="navbar bg-base-100 shadow-sm mt-6">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <p className="text-2xl font-bold">
          Smart<span className="text-gradient">Deals</span>
        </p>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      <div className="navbar-end gap-5">
        {user ? (
          <>
          <img className="rounded-xl w-10" src={user?.photoURL} alt="" />
          <p className="font-bold text-xl">{user?.displayName}</p>
          <Link to="/login">
            <button onClick={handleSignOut} className="btn btn-outline btn-primary">Logout</button>
          </Link>
          </>
        ) : (
          <>
            <Link to="/login">
              <button className="btn btn-outline btn-primary">Login</button>
            </Link>
            <Link to="/register">
              <button className="btn btn-outline btn-primary">Register</button>
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
