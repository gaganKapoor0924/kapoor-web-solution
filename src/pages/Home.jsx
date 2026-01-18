import React from "react";
import Header from "../components/Header";
import Banner from "../components/Banner";
import About from "../components/About";
import Services from "../components/Services";
import WhyChooseSection from "../components/WhyChooseSection";
import Portfolio from "../components/Portfolio";
import Pricing from "../components/Pricing";
import CallToAction from "../components/CallToAction";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div>
      <Header />
      <Banner />
      <About />
      <Services />
      <WhyChooseSection />
      <Portfolio />
      <Pricing />
      <CallToAction />
      <Contact />
      <Footer />
    </div>
  );
};

export default Home;
