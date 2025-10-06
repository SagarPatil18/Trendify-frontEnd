import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../componnent/Navbar";

export default function AppLayout({ cartItems, handleSearch, isLoggedIn, setIsLoggedIn }) {
  return (
    <>
      <Navbar
        handleSearch={handleSearch}
        cartItems={cartItems}
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
      />
      <Outlet />
    </>
  );
}

