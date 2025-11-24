import React, { useState } from "react";
import { Heart, ShoppingCart, Plus, Minus } from "lucide-react";
import { Facebook, Twitter, Linkedin, Share2 } from "lucide-react";
import LeftImageSlide from "./LeftImageSlide";
import RightInfo from "./RightInfo";

const DetailsRowOne = () => {
  return (
    <div className="bg-white p-8 rounded-lg">
      <div className="flex gap-12">
        {/* Left side - Product Images */}
        <div className=" w-[40%]">
          <LeftImageSlide />
        </div>
        <div className=" w-[60%]">
          <RightInfo />
        </div>
      </div>
    </div>
  );
};

export default DetailsRowOne;
