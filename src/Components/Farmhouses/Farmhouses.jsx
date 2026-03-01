import React from 'react'
import "./Farmhouses.css"
import Card from "../Card/Card.jsx";
import farmhouse from "../../assets/farmhouse2.jpg";
import farmhouse1 from "../../assets/farmhouse1.jpg";
import farmhouse2 from "../../assets/farmhouse.jpg";
const Farmhouses = () => {
  return (
    <div id='farmhouses'>
          <Card
        image1={farmhouse}
        image2={farmhouse1}
        image3={farmhouse2}
        title="1BHK Farmhouse in Prayagraj"
        price={"60,000"}
      />
    </div>
  )
}

export default Farmhouses
