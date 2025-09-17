import React from "react";
import { Link } from "react-router-dom";
//  import Items from './componnent/Items';
import backimg from "../assets/BackImg.png"; 

function Home() {
  return (
    <>
      <div className="container-fluid d-flex flex-column justify-content-center align-items-start"  style={{
          // backgroundImage: `url(${backimg})`,
          backgroundSize: "cover",
          // backgroundPosition: "center",
          height: "88vh",
          marginTop: "0px",
          backgroundColor: "#4e9797eb",
          color: "#000000eb",
          paddingLeft: "5%",
        }}>
        <h1
          className=""
          style={{
         
            fontSize: "70px",
          }}  
        >
          Welcome to Our  Trendify store
        </h1>
        <p
          style={{
          
            fontSize: "30px",
          }}
        >
        
          find the best product here
        </p>
        <button
          className="btn "
          style={{ color: "white", marginRight: "75%", marginTop: "3%", backgroundColor: "black", position: "relative"}}
        >
          <Link to="/Items" style={{ textDecoration: "none", color: "white" }}>
            Shop Now
          </Link>
        </button>
      </div>
    </>
  );
}

export default Home;
