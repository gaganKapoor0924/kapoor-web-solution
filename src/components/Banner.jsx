import React from "react";
import bannerImg from "../assets/banner1.jpg";

const Banner = () => {
  return (
    <section
      className="relative z-20 py-40 md:px-20 flex flex-col items-center justify-center text-center bg-cover bg-center bg-no-repeat max-h-[100vh] lg:h-screen"
      style={{ backgroundImage: `url(${bannerImg})` }}
    >
      <div class="z-10 absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-20 px-4">
        <h2
          data-aos="fade-up"
          className="font-bold text-2xl md:text-5xl text-white py-4"
        >
          Affordable Websites for Small Businesses & Startups
        </h2>
        <span
          data-aos="fade-up"
          data-aos-delay="500"
          className="text-2xl text-white"
        >
          We design fast, mobile-friendly websites that help your business get
          more customers online.
        </span>
      </div>
      <div className="relative z-20">
        <ul
          data-aos="fade-up"
          data-aos-delay="1000"
          className="flex items-center flex-col  gap-4 text-white py-4 lg:flex-row"
        >
          <li className="border border-solid border-white py-2 px-4 rounded-lg">
            Modern & Responsive Design
          </li>
          <li className="border border-solid border-white py-2 px-4 rounded-lg">
            WhatsApp & Call Integration
          </li>
          <li className="border border-solid border-white py-2 px-4 rounded-lg">
            SEO-Friendly Structure
          </li>
          <li className="border border-solid border-white py-2 px-4 rounded-lg">
            Affordable Pricing
          </li>
        </ul>
      </div>
      <div className="relative z-20 py-10 flex flex-col md:flex-row gap-4">
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-800 transition-all delay-75 duration-300 cursor-pointer">
          <a href="#contact">Get Free Website Quote</a>
        </button>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-800 transition-all delay-75 duration-300 cursor-pointer">
          <a href="https://api.whatsapp.com/send/?phone=919811732145&text=Hi+Kapoor+Web+Solutions%2C+I+want+a+website+for+my+business.+Please+share+details.&type=phone_number&app_absent=0">
            Chat on WhatsApp
          </a>
        </button>
      </div>
    </section>
  );
};

export default Banner;
