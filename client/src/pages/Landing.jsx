import React from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Gallery from "../components/Gallery";
import Features from "../components/Features";
import CTA from "../components/CTA";
import Testimonials from "../components/Testimonials";

function Landing() {
  return (
    <>
      <Hero />
      <About />
      <Features />
      <Gallery />
      <Testimonials />
      <CTA />
    </>
  );
}

export default Landing;
