import React from "react";
import "./foresthouses.css";
import Card from "../Card/Card.jsx";
import ski from "../../assets/ski.avif";
import ski1 from "../../assets/ski1.avif";
import ski2 from "../../assets/ski2.avif";
const Foresthouses = () => {
  return (
    <div id="foresthouses">
      <Card
        image1={ski}
        image2={ski1}
        image3={ski2}
        title="1BHK flat in Manali"
        price={"60,000"}
      />
    </div>
  );
};

export default Foresthouses;
