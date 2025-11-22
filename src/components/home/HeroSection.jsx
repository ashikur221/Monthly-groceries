import React from "react";
import HeroImage from "@/assets/images/homeImage.png";
import { Title18, Title72 } from "../common/Titlte";
import PrimaryButton from "../common/PrimaryButton";
import { heroIcons } from "@/utils/data";

const HeroSection = () => {
  return (
   <div className=" flex flex-col gap-20">
     <div className=" w-full flex items-center gap-6 section-padding-x">
      <div className=" w-1/2 flex flex-col gap-12 items-start">
        <Title72>
          Your Monthly Basket, Delivered with Consistency and Care
        </Title72>
        <div className=" flex flex-col gap-6 items-start">
          <Title18>
            Shop once, and we'll take care of the rest.With Cartura, your
            groceries and essentials arrive at your doorstep every month fresh,
            reliable, and perfectly timed.
          </Title18>
          <PrimaryButton path={`#`} name={`Start Your Monthly Basket`} />
        </div>

        <div className=" max-w-[600px] grid grid-cols-2 gap-6">
            {
            heroIcons.map((item,index)=>(
                <div className="flex items-center gap-3">
                    <span>
                        {<item.icon/>}
                    </span>
                    <Title18 className={`!text-black`}>
                        {item.text}
                    </Title18>


                </div>
            ))
            }

        </div>
      </div>
      <div className=" w-1/2 overflow-hidden">
        <img src={HeroImage} alt="hero image" className=" object-cover" />
      </div>
    </div>

    <Title18 className={`text-center w-full`}>
        Cartura is not about rushing groceries Your home stays stocked, your routine stays simple, and your time stays yours.
    </Title18>
   </div>
  );
};

export default HeroSection;
