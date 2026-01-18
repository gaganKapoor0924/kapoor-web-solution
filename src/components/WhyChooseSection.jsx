import React from "react";
import { IoMdCheckmarkCircle } from "react-icons/io";

const WhyChooseSection = () => {
  return (
    <section className="py-20 bg-white md:px-20">
      <h2 className="text-center text-4xl font-bold">Why Choose Us?</h2>
      <div data-aos="fade-up" className="mt-10 px-4">
        <ul className="grid lg:grid-cols-2 gap-4">
          <li className="flex items-center gap-2 text-xl">
            <IoMdCheckmarkCircle className="text-xl" />
            Affordable Pricing for Small Businesses
          </li>
          <li className="flex items-center gap-2 text-xl">
            <IoMdCheckmarkCircle className="text-xl" />
            Fast Project Delivery
          </li>
          <li className="flex items-center gap-2 text-xl">
            <IoMdCheckmarkCircle className="text-xl" />
            Mobile & SEO Optimized Websites
          </li>
          <li className="flex items-center gap-2 text-xl">
            <IoMdCheckmarkCircle className="text-xl" />
            Clear Communication
          </li>
          <li className="flex items-center gap-2 text-xl">
            <IoMdCheckmarkCircle className="text-xl" />
            Post-Launch Support
          </li>
          <li className="flex items-center gap-2 text-xl">
            <IoMdCheckmarkCircle className="text-xl" />
            100% Client Satisfaction Focus
          </li>
        </ul>
      </div>
    </section>
  );
};

export default WhyChooseSection;
