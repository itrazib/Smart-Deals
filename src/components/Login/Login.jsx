import React, { useContext } from 'react';
import { FcGoogle } from "react-icons/fc";
import { AuthContext } from '../AuthContext/AuthContext';
import { Navigate, useNavigate } from 'react-router';



const Login = () => {
  const { userSignIn, signInWithGoogle} = useContext(AuthContext)
const Navigate = useNavigate()



  const handleGoogleSignIn = () => {
     signInWithGoogle()
     .then(result => {
      Navigate('/')
      console.log(result)
    
     })
     .catch(err => {
      console.log(err)
     })
  }

  const handleSignIn = (e) => {
    e.preventDefault();
    // const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value

    userSignIn(email, password)
    .then(result => {
      console.log(result.user)
    })
    .catch(err => {
      console.log(err.message)
    })
     
  }
    return  (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Login
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Don’t have an account?{" "}
          <a href="#" className="text-[#632EE3] font-semibold hover:underline">
            Register Now
          </a>
        </p>

        <form onSubmit={handleSignIn} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-gray-700 mb-1">Email</label>
            <input
              type="email"
              name='email'
              placeholder="smsowkothasan@gmail.com"
              className="input input-bordered w-full bg-gray-50 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#632EE3]"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 mb-1">Password</label>
            <input
              type="password"
              name='password'
              placeholder="************"
              className="input input-bordered w-full bg-gray-50 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#632EE3]"
            />
          </div>

          <div className="text-right">
            <a href="#" className="text-sm text-[#632EE3] hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            className="w-full py-3 text-white font-semibold rounded-lg bg-gradient-to-r from-[#632EE3] to-[#9F62F2] hover:opacity-90 transition"
          >
            Sign In
          </button>
        </form>

        {/* OR divider */}
        <div className="flex items-center justify-center my-4">
          <div className="border-t border-gray-300 w-1/3"></div>
          <span className="text-gray-500 text-sm mx-3">OR</span>
          <div className="border-t border-gray-300 w-1/3"></div>
        </div>

        {/* Google Sign In */}
        <button onClick={handleGoogleSignIn}  className="flex items-center justify-center gap-2 w-full py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
          <FcGoogle size={22} />
          <span className="font-medium text-gray-700">Sign In With Google</span>
        </button>
      </div>
    </div>
    );
};

export default Login;