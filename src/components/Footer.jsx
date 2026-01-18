import React from "react";

const Footer = () => {
  return (
    <footer className="bg-slate-700 py-20">
      <div className="text-center">
        <ul className="flex flex-col lg:flex-row gap-4 items-center justify-center py-4 text-white">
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
            <a href="#choose">Why Choose Us?</a>
          </li>
          <li>
            <a href="#portfolio">Portfolio</a>
          </li>
          <li>
            <a href="#pricing">Pricing</a>
          </li>
          <li>
            <a href="#contact">Call To Action</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
        <div className="border-t border-slate-300 py-4">
          <p className="text-center text-white">
            © 2026 Kapoor Web Solutions. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
