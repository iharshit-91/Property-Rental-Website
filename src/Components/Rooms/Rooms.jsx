import React from "react";
import "./Rooms.css";
import Card from "../Card/Card.jsx";
import room from "../../assets/room.jpg";
import room1 from "../../assets/room1.jpg";
import room2 from "../../assets/room2.jpg";

import roomnew from "../../assets/roomnew.avif";
import roomnew1 from "../../assets/roomnew1.avif";
import roomnew2 from "../../assets/roomnew2.avif";

const Rooms = () => {
  return (
    <div id="rooms">
      <Card
        image1={room1}
        image2={room}
        image3={room2}
        title="1BHK Flat in Prayagraj"
        price={"40,000"}
      />

      <Card
        image1={roomnew}
        image2={roomnew1}
        image3={roomnew2}
        title="1BHK Flat in Jhasi"
        price={"40,000"}
      />
    </div>
  );
};

export default Rooms;
