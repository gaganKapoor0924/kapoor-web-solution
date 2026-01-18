import React from "react";
import { MdOutlineDeveloperBoard } from "react-icons/md";
import { FaBuilding } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { FaBug } from "react-icons/fa";
import { GrOptimize } from "react-icons/gr";

const Services = () => {
  return (
    <section id="services" className="bg-blue-600 py-20 md:px-20">
      <h2 className="text-4xl font-bold text-white text-center">
        Our Services
      </h2>
      <div
        data-aos="fade-up"
        className="grid grid-cols-1 px-4 gap-4  md:grid-cols-2 lg:grid-cols-2 lg:gap-10 py-10 lg:px-0"
      >
        <div className="flex items-start gap-4 bg-white p-4 rounded-lg">
          <MdOutlineDeveloperBoard className="text-6xl text-black" />
          <div className="">
            <h3 className="text-2xl font-bold">Website Development</h3>
            <p>
              Professional business websites that are fast, responsive, and
              user-friendly.
            </p>
          </div>
        </div>
        <div className="flex gap-4 bg-white p-4 rounded-lg">
          <FaBuilding className="text-6xl text-black" />
          <div className="">
            <h3 className="text-2xl font-bold">Frontend Development</h3>
            <p>
              Custom UI development using HTML, CSS, JavaScript, React, and
              modern frameworks.
            </p>
          </div>
        </div>
        <div className="flex gap-4 bg-white p-4 rounded-lg">
          <IoCartOutline className="text-6xl text-black" />
          <div className="">
            <h3 className="text-2xl font-bold">E-commerce Websites</h3>
            <p>
              Online stores with product listings, payment integration, and
              order management.
            </p>
          </div>
        </div>
        <div className="flex gap-4 bg-white p-4 rounded-lg">
          <FaBug className="text-6xl text-black" />
          <div className="">
            <h3 className="text-2xl font-bold">Website Redesign & Fixes</h3>
            <p>
              Upgrade outdated websites, improve performance, and fix UI/UX
              issues.
            </p>
          </div>
        </div>
        <div className="flex gap-4 bg-white p-4 rounded-lg">
          <GrOptimize className="text-6xl text-black" />
          <div className="">
            <h3 className="text-2xl font-bold">SEO-Ready Websites</h3>
            <p>
              Websites built with clean structure and SEO best practices to rank
              better on Google.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
