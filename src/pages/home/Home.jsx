import AboutSection from "@/components/home/AboutSection";
import Categories from "@/components/home/Categories";
import HeroSection from "@/components/home/HeroSection";
import React from "react";

const Home = () => {
  return (
    <div className=" flex flex-col gap-[120px]">
      <HeroSection />
      <AboutSection />
      <Categories />
    </div>
  );
};

export default Home;
