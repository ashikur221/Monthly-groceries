import AboutSection from "@/components/home/AboutSection";
import BlogSection from "@/components/home/BlogSection";
import Categories from "@/components/home/Categories";
import HeroSection from "@/components/home/HeroSection";
import HowShoppingWorksComponent from "@/components/home/HowShoppingWorksComponent";
import PricingSection from "@/components/home/PricingSection";
import QualitySection from "@/components/home/QualitySection";
import TestimonialSlider from "@/components/home/TestimonialSlider";
import React, { useEffect, useRef } from "react";
import { ScrollRestoration } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import ShoppingWorkMobile from "@/components/home/ShoppingWorkMobile";


const Home = () => {

  const HeroRef = useRef(null);
  const CatRef = useRef(null);
  const WorkRef = useRef(null);
  const TestimonialRef = useRef(null);
  const PricingRef = useRef(null);
  const BlogRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.fromTo(
      HeroRef.current,
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
    );

    gsap.fromTo(
      CatRef.current,
      { opacity: 0, y: -150 },
      {
        opacity: 1, y: 0, duration: 1, ease: "power2.out",
        scrollTrigger: {
          trigger: CatRef.current,
          start: "top 60%",
          // markers: true,
        }
      });

    gsap.fromTo(
      WorkRef.current,
      { opacity: 0, y: 150 },
      {
        opacity: 1, y: 0, duration: 1, ease: "power2.out",
        scrollTrigger: {
          trigger: WorkRef.current,
          start: "top 60%",
          // markers: true,
        }
      });

    gsap.fromTo(
      TestimonialRef.current,
      { opacity: 0, y: -150 },
      {
        opacity: 1, y: 0, duration: 1, ease: "power2.out",
        scrollTrigger: {
          trigger: TestimonialRef.current,
          start: "top 60%",
          // markers: true,
        }
      });


    gsap.fromTo(
      PricingRef.current,
      { opacity: 0, y: 150 },
      {
        opacity: 1, y: 0, duration: 1, ease: "power2.out",
        scrollTrigger: {
          trigger: PricingRef.current,
          start: "top 40%",
          // markers: true,
        }
      });

    gsap.fromTo(
      BlogRef.current,
      { opacity: 0, y: 150 },
      {
        opacity: 1, y: 0, duration: 1, ease: "power2.out",
        scrollTrigger: {
          trigger: BlogRef.current,
          start: "top 50%",
          // markers: true,
        }
      });


  }, [])

  return (
    <div className=" flex flex-col gap-[120px]">
      <ScrollRestoration />
      <div ref={HeroRef} className="">
        <HeroSection />
      </div>
      <AboutSection />
      <div className="" ref={CatRef}>
        <Categories />
      </div>
      <div className="" ref={WorkRef}>
        <HowShoppingWorksComponent />
      </div>
     

      <QualitySection />
      <div className="" ref={TestimonialRef}>
        <TestimonialSlider />
      </div>

      <div className="" ref={PricingRef}>
        <PricingSection />
      </div>

      <div className="" ref={BlogRef}>
        <BlogSection />
      </div>
    </div>
  );
};

export default Home;
