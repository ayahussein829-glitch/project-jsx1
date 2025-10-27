import React from 'react'
import { NavLink } from "react-router-dom";


export default function Navbar() {
  return (
    <>

    <nav className="navbar navbar-expand-lg bg-danger-subtle fixed-top ">
  <div className="container d-flex justify-align-content-between align-items-center">
    <a className="navbar-brand fw-bold fs-2  " href="#">Start Framework</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse " id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0 fw-medium fs-5  ">
       
        <li className="nav-item ">
          <NavLink className="nav-link active" aria-current="page" to=""></NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link custom-link" to="/About">ABOUT</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link custom-link" to="/Portfolio">PORTFOLIO</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link custom-link" to="/Contact">CONTACT</NavLink>
        </li>
        
        </ul>
          
    </div>
  </div>
</nav>
    </>
  )
}
