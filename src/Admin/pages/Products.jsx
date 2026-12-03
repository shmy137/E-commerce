import React, { useEffect, useState } from "react";
import useAdminProduct from "../hooks/useProduct";

function Products() {
  const {data : products = [], isLoading, error} = useAdminProduct();

  if(isLoading) return <p>Loading.....</p>
  if(error) return <p>{error.message}</p>
  return (
    <>
      {products.map((item) => (
        <div key={item.id}>
          {" "}
          <img src={item.image} alt={item.name} width="100" /> {item.name}
          <br />
          {item.price}
        </div>
      ))}
    </>
  );
}

export default Products;
