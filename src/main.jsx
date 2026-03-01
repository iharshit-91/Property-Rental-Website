import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Home from "./Components/Home/Home.jsx";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import Login from "./Components/Login/Login.jsx";
import Signup from "./Components/Signup/Signup.jsx";
import Houses from "./Components/Houses/Houses.jsx";
import Rooms from "./Components/Rooms/Rooms.jsx";
import Farmhouses from "./Components/Farmhouses/Farmhouses.jsx";
import Poolhouses from "./Components/Poolhouses/Poolhouses.jsx";
import Tenthouses from "./Components/Tenthouses/Tenthouses.jsx";
import Cabins from "./Components/Cabine/Cabine.jsx";
import Shops from "./Components/Shops/Shops.jsx";
import Foresthouses from "./Components/Foresthouses/Foresthouses.jsx";
import Listing from "./Components/Listing/Listing.jsx";
import UserContext from "./Context/UserContext.jsx";
import Contactus from "./Components/Contactus/Contactus.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route path="" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/houses" element={<Houses />} />
      <Route path="/rooms" element={<Rooms />} />
      <Route path="/farmhouses" element={<Farmhouses />} />
      <Route path="/poolhouses" element={<Poolhouses />} />
      <Route path="/tenthouses" element={<Tenthouses />} />
      <Route path="/cabins" element={<Cabins />} />s
      <Route path="/shops" element={<Shops />} />
      <Route path="/foresthouses" element={<Foresthouses />} />
      <Route path="/listing" element={<Listing />} />
      <Route path="/contactus" element={<Contactus />} />
    </Route>,
  ),
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <UserContext>
      <RouterProvider router={router} />
    </UserContext>
  </StrictMode>,
);
