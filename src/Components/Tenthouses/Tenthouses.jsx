import React from "react";
import "./tenthouses.css";
import Card from "../Card/Card.jsx";
import mountain from "../../assets/mountain.avif";
import mountain1 from "../../assets/mountain1.avif";
import mountain2 from "../../assets/mountain3.avif";
const Tenthouses = () => {
  return (
    <div id="tenthouses">
      <Card
        image1={mountain}
        image2={mountain1}
        image3={mountain2}
        title="1BHK House in Prayagraj"
        price={"30,000"}
      />
    </div>
  );
};

export default Tenthouses;
