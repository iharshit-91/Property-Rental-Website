import React from "react";
import "./Poolhouses.css";

import Card from "../Card/Card.jsx";
import house from "../../assets/house.jpg";
import house1 from "../../assets/housekichen.jpg";
import house2 from "../../assets/houseliving.jpg";
import villa from "../../assets/villa.jpg";
import villa1 from "../../assets/villa1.jpg";
import villa2 from "../../assets/villa3.jpg";

const Poolhouses = () => {
  return (
    <div id="poolhouses">
      <Card
        image1={villa2}
        image2={villa1}
        image3={villa}
        title="2BHK Morden Villa in Jhasi"
        price={"90,000"}
      />

      <Card
        image1={house}
        image2={house1}
        image3={house2}
        title="3BHK Villa in Varanasi"
        price={"40,000"}
      />
    </div>
  );
};

export default Poolhouses;
