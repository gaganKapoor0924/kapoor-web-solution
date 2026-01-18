import React from "react";

const Pricing = () => {
  return (
    <section id="pricing" className="bg-blue-600 py-10 md:py-20 md:px-20">
      <h2 className="text-center text-4xl text-white font-bold">Pricing</h2>
      <div className="py-10 px-4 lg:px-0">
        <ul data-aos="fade-up" className="grid lg:grid-cols-3 gap-4">
          <li className="text-center bg-white p-4 rounded-lg">
            <h3 className="font-bold text-2xl py-5 bg-blue-600 text-white rounded-lg">
              Starter Plan - ₹3,999
            </h3>
            <ul>
              <li className="py-4 border-b border-slate-300">
                1–3 Pages Website
              </li>
              <li className="py-4 border-b border-slate-300">
                Mobile Responsive Design
              </li>
              <li className="py-4 border-b border-slate-300">
                WhatsApp Button
              </li>
              <li className="py-4 border-b border-slate-300">Contact Form</li>
              <li className="py-4">Basic SEO Setup</li>
            </ul>
          </li>
          <li className="text-center bg-white p-4 rounded-lg">
            <h3 className="font-bold text-2xl py-5 bg-blue-600 text-white rounded-lg">
              Business Plan – ₹7,999
            </h3>
            <ul>
              <li className="py-4 border-b border-slate-300">Up to 5 Pages</li>
              <li className="py-4 border-b border-slate-300">Custom Design</li>
              <li className="py-4 border-b border-slate-300">
                Google Map Integration
              </li>
              <li className="py-4 border-b border-slate-300">
                SEO-Friendly Structure
              </li>
              <li className="py-4">Speed Optimization</li>
            </ul>
          </li>
          <li className="text-center bg-white p-4 rounded-lg">
            <h3 className="font-bold text-2xl py-5 bg-blue-600 text-white rounded-lg">
              Custom Plan – Contact Us
            </h3>
            <ul>
              <li className="py-4 border-b border-slate-300">
                React / Advanced Features
              </li>
              <li className="py-4 border-b border-slate-300">
                E-commerce / Dashboards
              </li>
              <li className="py-4 border-b border-slate-300">
                API Integrations
              </li>
              <li className="py-4">Fully Custom Requirements</li>
            </ul>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Pricing;
