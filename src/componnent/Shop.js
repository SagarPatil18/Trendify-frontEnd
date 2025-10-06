import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function Shop({ addToCart }) {
  const { id } = useParams(); // get product id from URL
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <h2 className="text-center mt-5">Loading...</h2>;

  // helper function to render stars
  const renderStars = (rate) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i}>{i < Math.round(rate) ? "⭐" : "☆"}</span>
    ));
  };

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-6 text-center">
          <img
            src={product.image}
            alt={product.title}
            className="img-fluid"
            style={{ maxHeight: "400px", objectFit: "contain" }}
          />
        </div>
        <div className="col-md-6">
          <h2>{product.title}</h2>
          <p className="text-muted">Category: {product.category}</p>
          <h4>${product.price}</h4>
          <p>{product.description}</p>
          <div className="mb-2">
            {renderStars(product.rating.rate)}{" "}
            <span className="text-muted">
              {product.rating.rate} ({product.rating.count} reviews)
            </span>
          </div>
          <button
            className="btn btn-success mt-3"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default Shop;
