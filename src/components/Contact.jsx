import React from "react";

const Contact = () => {
  return (
    <section
      id="contact"
      data-aos="fade-up"
      className="py-10 md:py-20 px-4 md:px-20 border-t border-solid border-slate-300 md:px-0"
    >
      <h2 className="text-center text-4xl font-bold pb-4">Get In Touch</h2>
      <p className="text-center text-xl">
        Have a project in mind or need a website? Contact us today for a free
        consultation.
      </p>
      <div className="flex flex-col  justify-between py-10 gap-4 lg:flex-row">
        <div data-aos="fade-right" className="flex-1 gap-4 bg-gray-300 p-4">
          <p>
            <b>Phone/ WhatsApp:</b> +91 9811732145
          </p>
          <p>
            <b>Email:</b> gagan.kapoor987@gmail.com
          </p>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3509.513134359092!2d77.28060257528023!3d28.403769575790477!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cde7ee48fdda1%3A0x1fdc37df92bc282e!2s321%2C%20Sector%2048%20Main%20Rd%2C%20Pocket%20A%2C%20Sanjay%20Gandhi%20Memorial%20Nagar%2C%20Sector%2048%2C%20Faridabad%2C%20Haryana%20121001!5e0!3m2!1sen!2sin!4v1768212711471!5m2!1sen!2sin"
            width="100%"
            height="90%"
            style={{ border: 0, paddingTop: "10px" }}
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
        <div data-aos="fade-left" className="flex-1">
          <form className="flex flex-col gap-2">
            <input
              type="text"
              placeholder="Enter Name"
              className="border border-solid border-slate-600 p-2"
            />
            <input
              type="text"
              placeholder="Enter Phone"
              className="border border-solid border-slate-600 p-2"
            />
            <input
              type="text"
              placeholder="Enter Email"
              className="border border-solid border-slate-600 p-2"
            />
            <textarea
              className="w-full h-80 border border-solid border-slate-600 p-2"
              placeholder="Project Details"
            ></textarea>
            <button className="bg-blue-600 text-white py-2 text-xl">
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
