
import { FcGoogle } from "react-icons/fc";
import { AuthContext } from '../AuthContext/AuthContext';
import { useContext } from "react";
import { Navigate, useNavigate } from "react-router";

const Register = () => {
    const { signInWithGoogle , createUser} =useContext(AuthContext)
    const Navigate = useNavigate()

    const handleSubmit = (e) =>{
       e.preventDefault()
      //  const name=e.target.name.value;
       const email = e.target.email.value;
      //  const image = e.target.image.value;
       const password = e.target.password.value;

       
       createUser(email, password)
       .then(result => {
        
        console.log(result.user)
       })
       .catch(err => {
        console.log(err.message)
       })
      
    }

    const handleSignInWithGoogle = () => {
        console.log('Sign in with google')
       signInWithGoogle()
        .then(result => {
           Navigate('/')
            console.log(result.user.displayName)
        })
        .catch(err => {
            console.log(err.message)
        })
    }
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Register Now!
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Already have an account?{" "}
          <a href="#" className="text-[#632EE3] font-semibold hover:underline">
            Login Now
          </a>
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-gray-700 mb-1">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter Your Name"
              className="input input-bordered w-full bg-gray-50 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#632EE3]"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 mb-1">Email</label>
            <input
              type="email"
              name="email"
              placeholder="examplexx@gmail.com"
              className="input input-bordered w-full bg-gray-50 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#632EE3]"
            />
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-gray-700 mb-1">Image-URL</label>
            <input
              type="text"
              name="image"
              placeholder="https://example.com/photo.jpg"
              className="input input-bordered w-full bg-gray-50 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#632EE3]"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 mb-1">Password</label>
            <input
              type="password"
              name="password"
              placeholder="**********"
              className="input input-bordered w-full bg-gray-50 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#632EE3]"
            />
          </div>

          {/* Register Button */}
          <input type="submit" value="Register" className="w-full py-3 text-white font-semibold rounded-lg bg-gradient-to-r from-[#632EE3] to-[#9F62F2] hover:opacity-90 transition"/>
{/* 
          <button
            type="submit"
            className="w-full py-3 text-white font-semibold rounded-lg bg-gradient-to-r from-[#632EE3] to-[#9F62F2] hover:opacity-90 transition"
          >
            Register
          </button> */}
        </form>

        {/* OR divider */}
        <div className="flex items-center justify-center my-4">
          <div className="border-t border-gray-300 w-1/3"></div>
          <span className="text-gray-500 text-sm mx-3">OR</span>
          <div className="border-t border-gray-300 w-1/3"></div>
        </div>

        {/* Google Sign In */}
        <button onClick={handleSignInWithGoogle} className="flex items-center justify-center gap-2 w-full py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
          <FcGoogle size={22} />
          <span className="font-medium text-gray-700">Sign Up With Google</span>
        </button>
      </div>
    </div>
    );
};

export default Register;