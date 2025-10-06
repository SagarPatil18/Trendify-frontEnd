import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom"; 
import "./Items.css"; // Make sure to create this CSS file

function Items({ searchQuery, addToCart }) {
  const [products, setProducts] = useState([]);
  const [filter, setFiltered] = useState([]);

  // Fetch products
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFiltered(data);
      });
  }, []);

  // Filter products based on search
  useEffect(() => {
    if (!searchQuery) {
      setFiltered(products);
    } else {
      setFiltered(
        products.filter((item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }
  }, [searchQuery, products]);

  // Render stars for ratings
  const renderStars = (rate) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i}>{i < Math.round(rate) ? "⭐" : "☆"}</span>
    ));
  };

  return (
    <div className="container mt-4">
      <div className="row" style={{ minHeight: "90vh", marginBottom: "20px" }}>
        {filter.map((product) => (
          <div key={product.id} className="col-md-3 mb-4">
            <div className="card h-100 product-card">
              {/* Clickable area */}
              <Link
                to={`/product/${product.id}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="card-img-top p-3"
                  style={{ height: "200px", objectFit: "contain" }}
                />
                <div className="card-body">
                  <h5 className="card-title">{product.title}</h5>
                  <p className="card-text text-muted">${product.price}</p>
                  <p>{product.category}</p>

                  {/* Ratings */}
                  <div className="mb-2">
                    {renderStars(product.rating.rate)}{" "}
                    <span className="text-muted" style={{ fontSize: "14px" }}>
                      {product.rating.rate} ({product.rating.count} reviews)
                    </span>
                  </div>
                </div>
              </Link>

              {/* Add to Cart button */}
              {/* <div className="card-footer bg-white border-0 text-center">
                <button
                  className="btn btn-primary"
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </button>
              </div> */}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Items;
