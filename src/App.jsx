import React from "react";
import "./App.css";
import Nav from "./Components/Nav/Nav.jsx";
import { Outlet } from "react-router-dom";
import Footer from "./Components/Footer/Footer.jsx";

const App = () => {
  return (
    <>
      <Nav />
      <Outlet />
     <Footer/>
    </>
  );
};

export default App;
