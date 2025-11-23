import AboutSection from "@/components/home/AboutSection";
import BlogSection from "@/components/home/BlogSection";
import Categories from "@/components/home/Categories";
import HeroSection from "@/components/home/HeroSection";
import HowShoppingWorks from "@/components/home/HowShoppingWorks";
import PricingSection from "@/components/home/PricingSection";
import QualitySection from "@/components/home/QualitySection";
import TestimonialSlider from "@/components/home/TestimonialSlider";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const Home = () => {
  return (
    <div className=" flex flex-col gap-[120px]">
      <ScrollRestoration />
      <HeroSection />
      <AboutSection />
      <Categories />
      <HowShoppingWorks />
      <QualitySection />
      <TestimonialSlider />
      <PricingSection />
      <BlogSection />
    </div>
  );
};

export default Home;
