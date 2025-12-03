import React from 'react';
import house from './Home-data';

function House() {
  return (
    <div className=" justify-between items-start  rounded-lg shadow-sm m-2 rounded-lg overflow-hidden shadow-md relative ">
       <div className='text-[20px] font-bold pl-5 pt-5'>
          <h1>Top deals on appliances</h1>
        </div>
      <div className='flex'>

      <div className="flex gap-10  p-5">
       
        {house.map((houses) => (
          <div 
            key={houses.id}
            className="flex flex-col items-center text-center"
          >
            <img 
              src={houses.Image} 
              alt={houses.name} 
              className="w-[100px] h-[100px] object-contain "
            />
            <p className="text-[11px] mt-1">{houses.name}</p>
            <p className="text-[11px] font-semibold text-gray-700">
              From ₹{houses.price}
            </p>
          </div>
        ))}
      </div>

      </div>
    </div>
  );
}

export default House;
