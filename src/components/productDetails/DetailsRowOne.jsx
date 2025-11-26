import React, { useState } from "react";
import { Heart, ShoppingCart, Plus, Minus } from "lucide-react";
import { Facebook, Twitter, Linkedin, Share2 } from "lucide-react";
import LeftImageSlide from "./LeftImageSlide";
import RightInfo from "./RightInfo";

const DetailsRowOne = () => {
  return (
    <div className="bg-white xlg:p-8 p-4 rounded-lg">
      <div className="flex xmd:flex-row flex-col xlg:gap-12 gap-6">
        {/* Left side - Product Images */}
        <div className=" xmd:w-[40%] w-full">
          <LeftImageSlide />
        </div>
        <div className=" xmd:w-[60%] w-full">
          <RightInfo />
        </div>
      </div>
    </div>
  );
};

export default DetailsRowOne;
