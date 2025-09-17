import React from "react";

function Cart({ cartItems, removeFromCart }) {
  return (
    <div className="container mt-4">
      <h2 className="mb-4">🛒 Your Cart</h2>

      {cartItems.length === 0 ? (
        <h5 className="text-muted">Your cart is empty</h5>
      ) : (
        <div className="row">
          {cartItems.map((item, index) => (
            <div key={index} className="col-md-4 mb-4">
              <div className="card cart-card h-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="card-img-top p-3"
                  style={{ height: "200px", objectFit: "contain" }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{item.title}</h5>
                  <p className="card-text text-muted">${item.price}</p>
                  <button className="btn btn-danger mt-auto"
                  onClick={() => removeFromCart(item.id)}
>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Cart;
