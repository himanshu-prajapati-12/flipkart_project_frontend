import React from 'react';
import Data from './mobile-data';

function Mobiles() {
  return (
    <div className=" justify-between items-start  rounded-lg shadow-sm m-2 rounded-lg overflow-hidden shadow-md relative ">
       <div className='text-[20px] font-bold pl-5 pt-5'>
          <h1>Best deals on smart phone</h1>
        </div>
      <div className='flex'>

      <div className="flex gap-5  p-5">
       
        {Data.map((mobile) => (
          <div 
            key={mobile.id}
            className="flex flex-col items-center text-center"
          >
            <img 
              src={mobile.Image} 
              alt={mobile.name} 
              className="w-[100px] h-[100px] object-contain "
            />
            <p className="text-[11px] mt-1">{mobile.name}</p>
            <p className="text-[11px] font-semibold text-gray-700">
              From ₹{mobile.price}
            </p>
          </div>
        ))}
      </div>

      </div>
    </div>
  );
}

export default Mobiles;
