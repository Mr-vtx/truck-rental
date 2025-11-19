import { useState } from "react";
import "./App.css";
import Homepage from "./pages/Home/Homepage";
import { Route, Routes } from "react-router-dom";
import LandingPage from "./pages/Home/Public/Home";
import About from "./pages/About/About";
import ContactSupport from "./pages/Support/Contact-Support";
import Profile from "./pages/Profile/Profile";
import Register from "./pages/Auth/Register";
import Login from "./pages/Auth/Login";
import Cart from "./pages/Cart/Cart";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/home" element={<Homepage />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<ContactSupport />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/register" element={<Register />} />
      <Route path="/signin" element={<Login />} />
      <Route path="/cart" element={<Cart />} />
    </Routes>
  );
}

export default App;
