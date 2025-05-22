import React, { useState } from "react";

const LoginSignup = () => {
  const [isSignup, setIsSignup] = useState(false);

  return (
    <div className="relative mt-10 w-[900px] h-[550px] mx-auto  rounded-2xl overflow-hidden shadow-xl bg-white flex">
      {/* Left Panel */}
      <div className="w-[260px] h-full bg-gradient-to-b from-green-700 to-green-500 text-white p-8 flex flex-col justify-center items-center">
        <div className="text-center">
          <h3 className="mb-4 text-lg font-semibold">
            {isSignup ? "Already have an account?" : "Don't have an account?"}
          </h3>
          <p className="mb-8">
            {isSignup ? "Please sign in!" : "Please sign up!"}
          </p>
          <button
            onClick={() => setIsSignup(!isSignup)}
            className="px-6 py-2 text-sm font-semibold tracking-wider uppercase transition border border-white rounded-full hover:bg-white hover:text-green-700"
          >
            {isSignup ? "Sign In" : "Sign Up"}
          </button>
        </div>
      </div>

      {/* Right Panel (Sliding Forms) */}
      <div className="relative w-[640px] h-full overflow-hidden">
        <div
          className={`flex w-[1280px] h-full transition-transform duration-700 ease-in-out ${
            isSignup ? "-translate-x-[640px]" : "translate-x-0"
          }`}
        >
          {/* Sign In Form */}
          <div className="w-[640px] h-full p-12">
            <h2 className="mb-8 text-4xl font-semibold text-center">Welcome</h2>
            <form className="flex flex-col items-center">
              <label className="block w-[260px] text-center mb-6">
                <span className="block text-xs text-gray-400 uppercase">Email</span>
                <input
                  type="email"
                  className="w-full py-2 text-center border-b border-gray-400 focus:outline-none focus:border-green-500"
                  placeholder="Enter your email"
                />
              </label>
              <label className="block w-[260px] text-center mb-6">
                <span className="block text-xs text-gray-400 uppercase">Password</span>
                <input
                  type="password"
                  className="w-full py-2 text-center border-b border-gray-400 focus:outline-none focus:border-green-500"
                  placeholder="Enter your password"
                />
              </label>
              <p className="mb-10 text-xs text-gray-400 cursor-pointer">Forgot password?</p>
              <button
                type="button"
                className="w-[260px] h-9 bg-yellow-400 rounded-full text-white uppercase tracking-wider font-semibold hover:bg-yellow-500 transition"
              >
                Sign In
              </button>
            </form>
          </div>

          {/* Sign Up Form */}
          <div className="w-[640px] h-full p-12">
            <h2 className="mb-8 text-4xl font-semibold text-center">Create your Account</h2>
            <form className="flex flex-col items-center">
              <label className="block w-[260px] text-center mb-6">
                <span className="block text-xs text-gray-400 uppercase">Name</span>
                <input
                  type="text"
                  className="w-full py-2 text-center border-b border-gray-400 focus:outline-none focus:border-green-500"
                  placeholder="Enter your name"
                />
              </label>
              <label className="block w-[260px] text-center mb-6">
                <span className="block text-xs text-gray-400 uppercase">Email</span>
                <input
                  type="email"
                  className="w-full py-2 text-center border-b border-gray-400 focus:outline-none focus:border-green-500"
                  placeholder="Enter your email"
                />
              </label>
              <label className="block w-[260px] text-center mb-10">
                <span className="block text-xs text-gray-400 uppercase">Password</span>
                <input
                  type="password"
                  className="w-full py-2 text-center border-b border-gray-400 focus:outline-none focus:border-green-500"
                  placeholder="Create a password"
                />
              </label>
              <button
                type="button"
                className="w-[260px] h-9 bg-yellow-400 rounded-full text-white uppercase tracking-wider font-semibold hover:bg-yellow-500 transition"
              >
                Sign Up
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;
