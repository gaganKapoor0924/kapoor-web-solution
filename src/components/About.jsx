import React from "react";
import aboutImg from "../assets/about.jpg";

const About = () => {
  return (
    <section className="py-20 md:px-20 fade-down" id="about">
      <div className="">
        <h2 data-aos="fade-up" className="text-center text-4xl font-bold pb-10">
          About Kapoor Web Solutions
        </h2>
        <div className="px-4 text-center flex flex-col lg:flex-row md:text-left gap-20">
          <div data-aos="fade-right" className="lg:flex-1">
            <p className="text-md pb-3 text-[#333]">
              <b>Kapoor Web Solutions</b> is a professional web development
              service dedicated to helping small businesses, startups, and local
              brands build a strong and reliable online presence. In today’s
              digital world, a website is often the first impression of a
              business — and we make sure that impression is clear,
              professional, and impactful.
            </p>

            <p className=" text-md pb-3 text-[#333]">
              We believe that every business, regardless of its size, deserves a
              clean, fast, and affordable website that actually works — not just
              looks good. Our focus is on creating websites that are easy to
              use, mobile-friendly, and designed to convert visitors into real
              customers.
            </p>

            <p className="text-md pb-3 text-[#333]">
              From simple business websites to fully custom web solutions, we
              handle the complete process with transparency, speed, and
              attention to detail. We work closely with our clients to
              understand their goals, suggest the right solutions, and deliver
              results that match their business needs.
            </p>
            <p className="text-md pb-3 text-[#333]">
              At <b>Kapoor Web Solutions</b>, we value honest communication,
              timely delivery, and long-term relationships. Whether you are
              launching a new business, upgrading an old website, or need a
              reliable developer for ongoing support, we are here to help you
              grow online with confidence.
            </p>
          </div>
          <div data-aos="fade-left" className="lg:flex-1">
            <img
              src={aboutImg}
              alt=""
              className="w-full h-96 object-cover rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
