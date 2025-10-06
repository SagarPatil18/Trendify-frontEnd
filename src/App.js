// src/App.jsx
import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";
import AppLayout from "./layouts/AppLayout";
import Items from "./componnent/Items";
import Home from "./componnent/Home";
import Contact from "./componnent/Contact";
import Cart from "./componnent/Cart";
import Login from "./componnent/Login";
import Shop from "./componnent/Shop"; // ✅ imported

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // hydrate login status
  useEffect(() => {
    const loginStatus = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loginStatus);
  }, []);

  // hydrate cart
  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) {
      try {
        setCartItems(JSON.parse(saved));
      } catch {}
    }
  }, []);

  // persist cart
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Add to cart
  const addToCart = (item) => {
    setCartItems((prev) => [...prev, item]);
  };

  // Remove from cart
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((p) => p.id !== id));
  };

  // Search handler
  const handleSearch = (query) => {
    setSearchQuery(query.toLowerCase());
  };

  return (
    <Router>
      <Routes>
        {/* Login Page */}
        <Route
          path="/login"
          element={
            isLoggedIn ? (
              <Navigate to="/" replace />
            ) : (
              <Login setIsLoggedIn={setIsLoggedIn} />
            )
          }
        />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route
            element={
              <AppLayout
                cartItems={cartItems}
                handleSearch={handleSearch}
                isLoggedIn={isLoggedIn}
                setIsLoggedIn={setIsLoggedIn}
              />
            }
          >
            <Route index element={<Home />} />
            <Route
              path="items"
              element={<Items searchQuery={searchQuery} addToCart={addToCart} />}
            />
            <Route path="contact" element={<Contact />} />
            <Route
              path="cart"
              element={<Cart cartItems={cartItems} removeFromCart={removeFromCart} />}
            />
            {/* ✅ Product Details Route */}
            <Route path="product/:id" element={<Shop addToCart={addToCart} />} />
          </Route>
        </Route>

        {/* Fallback for unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
