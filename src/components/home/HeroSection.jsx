import React from "react";
import HeroImage from "@/assets/images/homeImage.png";
import { Title18, Title72 } from "../common/Titlte";
import PrimaryButton from "../common/PrimaryButton";
import { heroIcons } from "@/utils/data";
import { ImageProvider } from "@/lib/ImageProvider";

const HeroSection = () => {
  return (
    <div className="flex flex-col">
      {/* Main Title */}
      <Title72 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black text-center w-full md:w-10/12 lg:w-8/12 mx-auto px-4">
        Your Monthly Basket, Delivered with Consistency and Care
      </Title72>

      {/* Main Content Grid */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-3 items-center gap-8 lg:gap-6 section-padding-x mt-0 lg:-mt-12">

        {/* Left Column - Text Content & Features */}
        <div className="flex flex-col gap-8 lg:gap-12 items-start order-2 lg:order-1">
          <div className="flex flex-col gap-6 items-start">
            <Title18 className="text-left">
              Shop once, and we'll take care of the rest.With Cartura, your
              groceries and essentials arrive at your doorstep every month fresh,
              reliable, and perfectly timed.
            </Title18>
            <PrimaryButton path={`#`} name={`Start Your Monthly Basket`} />
          </div>

          <div className="w-full max-w-[600px] grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
            {heroIcons.map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <span>
                  <item.icon />
                </span>
                <Title18 className="!text-black">
                  {item.text}
                </Title18>
              </div>
            ))}
          </div>
        </div>

        {/* Center Column - Image */}
        <div className="overflow-hidden order-1 lg:order-2">
          <img
            src={ImageProvider.homeBanner}
            alt="hero image"
            className="w-full h-auto object-cover max-w-[500px] mx-auto lg:max-w-none"
          />
        </div>

        {/* Right Column - Buttons */}
        <div className="flex flex-col gap-6 lg:gap-10  items-center order-3">
          <button className="border shadow-sm rounded-full p-3 lg:p-4 border-black text-sm lg:text-base w-full lg:w-fit max-w-[280px] lg:max-w-none">
            Set it once. Receive it monthly
          </button>
          <button className="border shadow-sm lg:-rotate-[10deg] rounded-full p-3 lg:p-4 text-[#3ECF8E] bg-[#3ECF8E]/5 px-6 lg:px-10 text-sm lg:text-base w-full lg:w-fit max-w-[280px] lg:max-w-none transform transition-transform hover:scale-105">
            Fast & Easy Delivery
          </button>
          <button className="border lg:rotate-[2deg] shadow-sm rounded-full p-3 lg:p-4 text-[#FFA654] bg-[#FFA654]/5 px-6 lg:px-10 text-sm lg:text-base w-full lg:w-fit max-w-[280px] lg:max-w-none transform transition-transform hover:scale-105">
            Trust & Convenience
          </button>
        </div>
      </div>

      {/* Bottom Text */}
      <Title18 className="text-center w-full px-4 mt-10">
        Cartura is not about rushing groceries Your home stays stocked, your routine stays simple, and your time stays yours.
      </Title18>
    </div>
  );
};

export default HeroSection;