import React from "react";
import AboutImage from "@/assets/images/about.png";
import LeafText from "../common/LeafText";
import { Title18, Title48 } from "../common/Titlte";
import { FaLeaf, FaClock, FaSync, FaLanguage } from "react-icons/fa";
import PrimaryButton from "../common/PrimaryButton";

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
  return (
    <div className="section-padding-x section-padding-y bg-[#FDF5FF] flex w-full gap-[120px] items-center">
      {/* Left image */}
      <div className="w-1/2">
        <img
          src={AboutImage}
          className="w-full h-full object-cover rounded-2xl"
          alt="about image"
        />
      </div>

      {/* Right content */}
      <div className="flex flex-col gap-12 w-1/2">
        <div className="flex flex-col gap-9">
          <div className="flex flex-col gap-3">
            <LeafText text={`About us`} />
            <Title48>
              Fresh groceries delivered to your door — every month.
            </Title48>
          </div>

          <Title18>
            GroBasket makes your monthly grocery shopping effortless. Build your
            basket once and enjoy automatic monthly deliveries of your favorite
            essentials, all with flexible pause and skip options.
          </Title18>
        </div>

        {/* ✨ Feature List Section */}
        <div className="flex flex-col gap-8 items-start">
          {features.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-3 text-[17px] text-[#1E1E1E]"
            >
              <div className="bg-[#A855F7] w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-[2px]">
                {item.icon}
              </div>
              <span className="font-semibold">{item.title}:</span>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}

          <PrimaryButton path={`#`} name={`Learn More`} />
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
