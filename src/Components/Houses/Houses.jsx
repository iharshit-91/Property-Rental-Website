import React from 'react'
import "./Houses.css"
import Card from '../Card/Card.jsx'
import house from "../../assets/house.jpg";
import house1 from "../../assets/housekichen.jpg";
import house2 from "../../assets/houseliving.jpg";
import village from "../../assets/village.avif";
import village1 from "../../assets/village1.avif";
import village2 from "../../assets/village2.avif";
const Houses = () => {
  return (
    <div id='houses'>
    <Card
        image1={house}
        image2={house1}
        image3={house2}
        title="3BHK Villa in Varanasi"
        price={"40,000"}
      />

         <Card
        image1={village}
        image2={village1}
        image3={village2}
        title="2BHK House in Prayagraj"
        price={"80,000"}
      />
    </div>
  )
}

export default Houses
