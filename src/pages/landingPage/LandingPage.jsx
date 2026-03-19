import React from "react";
import NavBar from "../../components/navbar/NavBar";
import Hero from "../../sections/Hero/Hero";
import Services from "../../sections/Services/Services";
import About from "../../sections/About/About";
import Contact from "../../sections/contact/Contact";
import Footer from "../../components/footer/Footer";

const LandingPage = () => {
  return (
    <>
      <NavBar />
      <Hero />
      <Services />
      <About />
      <Contact />
      <Footer />
    </>
  );
};

export default LandingPage;
