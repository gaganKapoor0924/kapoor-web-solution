import React from "react";

const CallToAction = () => {
  return (
    <section
      data-aos="fade-up"
      className="py-10 md:py-20 md:px-10 px-4 md:px-0"
    >
      <h2 className="text-center text-4xl font-bold">
        Ready to Grow Your Business Online?
      </h2>
      <p className="text-center py-4 text-xl">
        Let’s build a website that represents your business professionally and
        helps you reach more customers.
      </p>
      <div className="flex flex-col items-center justify-center gap-4 md:gap-10 py-5 md:flex-row">
        <button className="bg-blue-600 py-2 px-6 text-white text-xl rounded-lg">
          <a href="#contact">Get Free Quote</a>
        </button>
        <button className="bg-blue-600 py-2 px-6 text-white text-xl rounded-lg">
          <a href="https://api.whatsapp.com/send/?phone=919811732145&text=Hi+Kapoor+Web+Solutions%2C+I+want+a+website+for+my+business.+Please+share+details.&type=phone_number&app_absent=0">
            Talk on WhatsApp
          </a>
        </button>
      </div>
    </section>
  );
};

export default CallToAction;
