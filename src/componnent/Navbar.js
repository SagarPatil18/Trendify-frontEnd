import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Logo from "../assets/TrendyFy.png";
import cart from "../assets/Cart.png";
import "./Style.css";

function Navbar({ handleSearch, cartItems, isLoggedIn, setIsLoggedIn }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.setItem("isLoggedIn", "false");
    setIsLoggedIn(false);
    navigate("/login");
  };

  const clearStorage = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    navigate("/login");
    alert("Local storage cleared!");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: "#ffffffeb", color: "#000000eb", padding: "10px 20px" }}>
      <div className="container-fluid d-flex justify-content-between align-items-center">
        {/* Logo */}
        <NavLink className="navbar-brand d-flex align-items-center" to="/">
          <img src={Logo} alt="Logo" width="60" height="60" />
        </NavLink>

        {/* Toggle button for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav d-flex align-items-center justify-content-evenly w-100 mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link active" to="/" style={{color: "black"}}>Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link active" to="/contact" style={{color: "black"}}>Contact</NavLink>
            </li>

            {/* Search */}
            <form className="d-flex ms-3" role="search" onSubmit={(e) => e.preventDefault()} style={{ width: "40%" }}>
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search anything here"
                aria-label="Search"
                onChange={(e) => handleSearch(e.target.value)}
              />
            </form>

            {/* Cart */}
            <li className="nav-item ms-3">
              <NavLink className="nav-link d-flex align-items-center" to="/cart">
                <div style={{ position: "relative" }}>
                  <img src={cart} alt="Cart" width="40" height="40" />
                  <span
                    style={{
                      position: "absolute",
                      top: "-8px",
                      right: "-8px",
                      background: "red",
                      color: "white",
                      borderRadius: "50%",
                      padding: "2px 6px",
                      fontSize: "0.9rem",
                      fontWeight: "bold",
                    }}
                  >
                    {cartItems.length}
                  </span>
                </div>
                <span className="ms-1">Cart</span>
              </NavLink>
            </li>

            {/* Logout */}
            {isLoggedIn && (
              <>
                <button className="btn btn-danger ms-3" onClick={handleLogout}>
                  Logout
                </button>
                {/* <button className="btn btn-warning ms-2" onClick={clearStorage}>
                  Clear Storage
                </button> */}
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
