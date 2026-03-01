import React from "react";
import "./Shops.css";
import Card from "../Card/Card.jsx";
import hut1 from "../../assets/hut1.avif";
import hut2 from "../../assets/hut2.avif";
import hut3 from "../../assets/hut3.avif";
const Shops = () => {
  return (
    <div id="shops">
      <Card
        image1={hut3}
        image2={hut2}
        image3={hut1}
        title="1BHK Hut in Prayagraj"
        price={"20,000"}
      />
    </div>
  );
};

export default Shops;
