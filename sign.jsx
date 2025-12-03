import React from 'react'

function Sign() {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-50">
      <div className="border inline-block p-10 rounded-2xl shadow-lg bg-white">
        <h1 className="font-bold p-5 text-center text-2xl">Sign Up</h1>
        
        <form action="" className="space-y-5">
          <input
            type="text"
            placeholder="First name"
            className="block border rounded-2xl text-center w-64 p-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />

          <input
            type="text"
            placeholder="Last name"
            className="block border rounded-2xl text-center w-64 p-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />

          <input
            type="email"
            placeholder="Enter your Email Id"
            className="block border rounded-2xl text-center w-64 p-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />

          <input
            type="tel"
            placeholder="Enter Phone number"
            className="block border rounded-2xl text-center w-64 p-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />

          {/* Sign Up Button */}
          <button
            type="submit"
            className="block w-64 bg-amber-600 text-white font-bold py-2 rounded-2xl hover:bg-amber-700 transition duration-300"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  )
}

export default Sign
