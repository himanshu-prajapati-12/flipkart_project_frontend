import React from 'react';
import products from './product-data';  // ✅ correct import

function Product() {   // ✅ Capitalized name
  return (
    <div className="text-[10px] flex gap-8 justify-center bg-white pt-3  p-2 mt-3  shadow-md m-3 inset-shadow-sm ">
  {products.map((product) => (
    
    <div
      key={product.id}
      className="flex flex-col items-center text-center"
    >
      <img
        src={product.Image}
        alt={product.name}
        className="w-10 mb-1"
      />
      <p className="text-[10px]">{product.name}</p>
    </div>
  ))}
</div>

  );
}

export default Product;
