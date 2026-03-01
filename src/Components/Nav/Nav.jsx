import React, { useState } from "react";
import "./Nav.css";
import { IoSearch } from "react-icons/io5";
import { RxHamburgerMenu } from "react-icons/rx";
import { CgProfile } from "react-icons/cg";
// nav2 svg
import { MdOutlineWhatshot } from "react-icons/md";
import { GiFamilyHouse } from "react-icons/gi";
import { MdBedroomParent } from "react-icons/md";
import { PiFarm } from "react-icons/pi";
import { MdOutlinePool } from "react-icons/md";
import { LuTentTree } from "react-icons/lu";
import { GiWoodCabin } from "react-icons/gi";
import { SiHomeassistantcommunitystore } from "react-icons/si";
import { FaTreeCity } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";

const Nav = () => {
  let [visible, setVisible] = useState(false);

  return (
    <div id="Nav">
      {visible ? (
        <div className="hamburger">
          <Link to={"/login"}>
            <div className="ham1">Login</div>
          </Link>
          <Link to={"/Signup"}>
            <div className="ham1">SignUp</div>
          </Link>
          <Link to={"/Listing"}>
            {" "}
            <div className="ham1">List Your Home</div>{" "}
          </Link>
          <Link to={"/contactus"}>
            {" "}
            <div className="ham1">Help center</div>
          </Link>
        </div>
      ) : (
        <div> </div>
      )}

      <div className="nav1">
        <Link to={"/"}></Link>{" "}
        <div className="logo">
          <h1>Stayzly..</h1>
        </div>{" "}
        <Link />
        <div className="search">
          <input type="text" placeholder="Search Destination" />
          <button>
            <span>Search</span> <IoSearch />
          </button>
        </div>
        <div className="ham">
          <Link to={"/Listing"}>
            {" "}
            <button id="btn1">List Your Home</button>{" "}
          </Link>
          <button
            id="btn2"
            onClick={() => {
              setVisible((prev) => !prev);
            }}
          >
            <RxHamburgerMenu id="svg1" />
            <CgProfile id="svg2" />
          </button>
        </div>
      </div>
      <div className="nav2">
        <NavLink to={""}>
          {" "}
          <div className="svg11">
            <MdOutlineWhatshot /> <h3>Trending</h3>
          </div>{" "}
        </NavLink>

        {/*  */}
        <NavLink to={"/houses"}>
          <div className="svg11">
            <GiFamilyHouse /> <h3>Houses</h3>
          </div>{" "}
        </NavLink>

        {/*  */}
        <NavLink to={"/rooms"}>
          <div className="svg11">
            <MdBedroomParent /> <h3>Rooms</h3>
          </div>
        </NavLink>

        {/*  */}
        <NavLink to={"/farmhouses"}>
          <div className="svg11">
            <PiFarm /> <h3>Farm Houses</h3>
          </div>
        </NavLink>

        {/*  */}
        <NavLink to={"/poolhouses"}>
          <div className="svg11">
            <MdOutlinePool /> <h3>Pool Houses</h3>
          </div>
        </NavLink>

        {/*  */}
        <NavLink to={"/tenthouses"}>
          <div className="svg11">
            <LuTentTree /> <h3>Tent Houses</h3>
          </div>
        </NavLink>

        {/*  */}
        <NavLink to={"/cabins"}>
          <div className="svg11">
            <GiWoodCabin /> <h3>Cabins</h3>
          </div>
        </NavLink>

        {/*  */}
        <NavLink to={"/shops"}>
          <div className="svg11">
            <SiHomeassistantcommunitystore /> <h3>Shops</h3>
          </div>
        </NavLink>

        {/*  */}
        <NavLink to={"/foresthouses"}>
          <div className="svg11">
            <FaTreeCity /> <h3>Forest Houses</h3>
          </div>
        </NavLink>
      </div>
    </div>
  );
};

export default Nav;
