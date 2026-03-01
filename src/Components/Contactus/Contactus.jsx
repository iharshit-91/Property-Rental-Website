import React from "react";
import "./Contactus.css";
const Contactus = () => {
  return (
    <div id="contact">
      <form action="https://formspree.io/f/mkovedea" method="POST">
        <span id="contacttitle">Contact Page</span>
        <div className="list">
          <label htmlFor="name1">Username</label>
          <input name="username" type="text" id="name1" required />
        </div>

        <div className="list">
          <label htmlFor="email">Email</label>
          <input name="email" type="text" id="email" required />
        </div>

        <div className="list">
          <label htmlFor="mess">Message</label>
          <textarea name="message" id="mess"></textarea>
        </div>
        <button id="contactbtn">Submit</button>
      </form>
    </div>
  );
};

export default Contactus;
