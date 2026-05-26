import React from 'react'
import { useEffect, useState } from "react";
import "./App.css";

const Product = ({name,age}) => {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  console.log(`product props ${name} and ${age}`)

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProduct() {
      try {
        console.log(`fetchProduct props ${name} and ${age}`)
        const response = await fetch(
          "https://api.freeapi.app/api/v1/public/randomproducts?page=1&limit=10&inc=category%2Cprice%2Cthumbnail%2Cimages%2Ctitle%2Cid&query=mens-watches",
          {
            signal: controller.signal,
          }
        );

        const result = await response.json();

        const productArr = result.data.data;

        setProduct(productArr);
      } catch (error) {
        if (error.name === "AbortError") {
          console.log("Request Aborted");
        } else {
          console.log(error);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();

    return () => {
      controller.abort();
    };
  }, []);

  if (loading) {
    return <h1>Loading...</h1>;
  }

  return (
    <div className="container">
      {product.map((p) => (
        <div className="card" key={p.id}>
          <img
            src={p.images?.[0] || p.thumbnail}
            alt={p.title}
            width="200"
          />

          <h2>{p.title}</h2>

          <p>Category: {p.category}</p>

          <h3>₹ {p.price}</h3>
        </div>
      ))}
    </div>
  );
}

export default Product
