import React from 'react';
import {useEffect, useState} from 'react';

const Products = () => {
  const [products, setProducts] = React.useState([]);
  const loadProducts = async () => {
    try {
      const response = await fetch("https://dummyjson.com/products");
      const data = await response.json();
      setProducts(data.products);
      console.log(data);
    } catch (error) {
      console.error("Error:", error);
    }
  };
  useEffect(() => {
    loadProducts();

  }, []);

  
return (
  <div className="min-h-screen bg-gray-100 p-8">

    <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
      Total {products.length} Products Found
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

      {products.map((item) => (
        <div key={item.id} className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition">

          <img
            src={item.thumbnail}
            alt={item.title}
            className="w-full h-48 object-contain rounded-lg mb-4"
          />

          <h2 className="text-lg font-semibold text-gray-800 text-center">
            {item.title}
          </h2>

        </div>
      ))}

    </div>
  </div>
);

};

export default Products;