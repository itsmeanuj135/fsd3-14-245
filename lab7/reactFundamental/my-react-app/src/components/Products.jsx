import React from 'react';
import {useEffect, useState} from 'react';

const Products = () => {
  const [products, setProducts] = React.useState([]);
  const loadProducts = async () => {
    try {
      const response = await fetch("https://dummyjson.com/products");
      const data = await response.json();
      setProducts(data);
      console.log(data);
    } catch (error) {
      console.error("Error:", error);
    }
  };
  useEffect(() => {
    loadProducts();

  }, []);

  return (
    <>
    <h2>Total {products.total} Products found</h2>
  
    </>
  
  )
}

export default Products;