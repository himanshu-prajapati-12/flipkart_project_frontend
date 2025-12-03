import React from 'react'
function cart() {
  return (
    <div className="flex flex-col justify-center items-center h-screen">
  <img
    src="https://rukminim2.flixcart.com/www/800/800/promos/16/05/2019/d438a32e-765a-4d8b-b4a6-520b560971e8.png?q=90"
    alt="image"
    className="w-48"
  />
  <p className="text-[15px] font-sans mt-2">Missing Cart items?</p>
  <p className="text-[10px] mb-3">Login to see the items you added previously</p>
  <button className="bg-amber-600 text-white text-[10px] px-5 py-1 font-bold rounded">
    Login
  </button>
</div>

  )
}

export default cart
