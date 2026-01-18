import React from "react";
import eduma from "../assets/eduma.png";

const Portfolio = () => {
  return (
    <section
      id="portfolio"
      className="py-10 md:py-20 md:px-20 border border-t-2 border-b-0 border-l-0 border-r-0 border-solid border-slate-200"
    >
      <h2 className="text-center text-4xl font-bold">Portfolio</h2>
      <div data-aos="fade-up" className="py-10 md:py-20">
        <ul className="px-4 grid lg:grid-cols-3 gap-4 lg:px-0">
          <li className="border border-slate-300 overflow-hidden">
            <img
              src={eduma}
              alt=""
              className="scale-100 hover:scale-105 transition-all delay-100 duration-300"
            />
          </li>
          {/* <li className="border border-slate-300 overflow-hidden">
            <img
              src={eduma}
              alt=""
              className="scale-100 hover:scale-105 transition-all delay-100 duration-300"
            />
          </li>
          <li className="border border-slate-300 overflow-hidden">
            <img
              src={eduma}
              alt=""
              className="scale-100 hover:scale-105 transition-all delay-100 duration-300"
            />
          </li>
          <li className="border border-slate-300 overflow-hidden">
            <img
              src={eduma}
              alt=""
              className="scale-100 hover:scale-105 transition-all delay-100 duration-300"
            />
          </li>
          <li className="border border-slate-300 overflow-hidden">
            <img
              src={eduma}
              alt=""
              className="scale-100 hover:scale-105 transition-all delay-100 duration-300"
            />
          </li>
          <li className="border border-slate-300 overflow-hidden">
            <img
              src={eduma}
              alt=""
              className="scale-100 hover:scale-105 transition-all delay-100 duration-300"
            />
          </li> */}
        </ul>
      </div>
    </section>
  );
};

export default Portfolio;
