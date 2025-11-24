import React, { useEffect, useRef } from "react";
import AboutImage from "@/assets/images/about.png";
import LeafText from "../common/LeafText";
import { Title18, Title48 } from "../common/Titlte";
import { FaLeaf, FaClock, FaSync, FaLanguage } from "react-icons/fa";
import PrimaryButton from "../common/PrimaryButton";
import { ImageProvider } from "@/lib/ImageProvider";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";


const features = [
  {
    icon: <FaLeaf className="text-white w-4 h-4" />,
    title: "Fresh & Healthy",
    desc: "Only the freshest groceries, sourced for quality and taste.",
  },
  {
    icon: <FaClock className="text-white w-4 h-4" />,
    title: "Save Time",
    desc: "No need to shop weekly — your basket is delivered automatically.",
  },
  {
    icon: <FaSync className="text-white w-4 h-4" />,
    title: "Flexible",
    desc: "Pause, skip, or edit your basket anytime to fit your schedule.",
  },
  {
    icon: <FaLanguage className="text-white w-4 h-4" />,
    title: "Bilingual",
    desc: "Available in both Arabic and English for ease of use.",
  },
];

const AboutSection = () => {

  const ImgRef = useRef(null);
  const TextRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(
      ImgRef.current,
      { opacity: 0, x: 50 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ImgRef.current,
          start: "top 60%",
          // markers: true,
        },
      }
    );

    gsap.fromTo(
      TextRef.current,
      { opacity: 0, x: -50 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: TextRef.current,
          start: "top 60%",
          // markers: true,
        },
      }
    );
  }, []);


  return (
    <div className="section-padding-x section-padding-y bg-[#FDF5FF] flex flex-col lg:flex-row w-full gap-12 lg:gap-16 xl:gap-[120px] items-center">
      {/* Left image */}
      <div ref={ImgRef} className="w-full lg:w-1/2 order-2 lg:order-1">
        <img
          src={ImageProvider.Door}
          className="w-full h-auto max-w-[600px] mx-auto lg:max-w-none object-cover rounded-2xl"
          alt="about image"
        />
      </div>

      {/* Right content */}
      <div ref={TextRef} className="flex flex-col gap-8 lg:gap-12 w-full lg:w-1/2 order-1 lg:order-2">
        <div className="flex flex-col gap-6 lg:gap-9">
          <div className="flex flex-col items-center lg:items-start gap-3 text-center lg:text-left">
            <LeafText text={`About us`} />
            <Title48 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
              Fresh groceries delivered to your door — every month.
            </Title48>
          </div>

          <Title18 className="text-center lg:text-left">
            GroBasket makes your monthly grocery shopping effortless. Build your
            basket once and enjoy automatic monthly deliveries of your favorite
            essentials, all with flexible pause and skip options.
          </Title18>
        </div>

        {/* ✨ Feature List Section */}
        <div className="flex flex-col gap-6 lg:gap-8 items-center lg:items-start">
          {features.map((item, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row items-start gap-3 text-base lg:text-[17px] text-[#1E1E1E] max-w-full"
            >
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="bg-[#A855F7] w-6 h-6 rounded-full flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <span className="font-semibold sm:min-w-[120px] lg:min-w-[140px]">
                  {item.title}:
                </span>
              </div>
              <p className="text-gray-600 sm:flex-1 text-sm lg:text-base">
                {item.desc}
              </p>
            </div>
          ))}

          <div className="w-full sm:w-auto text-center lg:text-left">
            <PrimaryButton path={`#`} name={`Learn More`} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;