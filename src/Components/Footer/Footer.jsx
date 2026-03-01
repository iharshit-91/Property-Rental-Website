import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";
const Footer = () => {
  return (
    <div id="footer">
      <div className="footer1">
        <div className="box">
          <span id="contact1">Contact Us</span>
          <span>+910000000000</span>
          <span>abcd123@gmail.com</span>
          <span>Address,city,india</span>
        </div>
        <div className="box">
          <span id="services">Our Services</span>
          <span>Home</span>
          <span>Add Listing</span>
          <span>Rent</span>
        </div>
        <div className="box">
          <span id="Quick">Quick Link</span>
          <span>Knowledge Base</span>
          <span>FAQ</span>
          <span>Contact</span>
        </div>
        <div className="box">
          <span id="logo">STAYZLY </span>

          <Link to={"/contactus"}>
            <button>Contact Us</button>
          </Link>
        </div>
      </div>
      <div className="footer2">
        <span>Privacy Policy</span>
        <span>Use of Terms</span>
      </div>
    </div>
  );
};

export default Footer;
