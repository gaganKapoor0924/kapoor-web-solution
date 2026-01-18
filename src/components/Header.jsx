import React from "react";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-white">
      <div className="bg-slate-900 py-2 px-8 md:px-20 flex  flex-col items-center md:flex-row md:justify-between">
        <div className=" text-white text-sm">
          Hno 321, Sector - 48, NIT faridabad
        </div>
        <div className="text-white text-sm font-bold">
          <a href="tel:9811732145">+91 9811732145</a>
        </div>
      </div>
      <div className="py-5 px-8 md:px-20 flex md:flex md:flex items-center md:justify-between">
        <div className="py-2">
          <img src={logo} alt="" className="w-[100px] lg:w-[120px]" />
        </div>
        <nav className="hidden md:block">
          <ul className="flex md:gap-4 lg:gap-6 text-sm lg:text-xl font-semibold">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="#about">About Us</a>
            </li>
            <li>
              <a href="#services">Services</a>
            </li>
            <li>
              <a href="#portfolio">Portfolio</a>
            </li>
            <li>
              <a href="#pricing">Pricing</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </nav>
        <div className="hidden md:block">
          <button className="bg-[#0099f4] py-2 px-4 rounded-lg text-white font-bold">
            <a href="#contact">Contact Us</a>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
