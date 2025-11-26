import React from "react";
import { HomeIcon } from "../common/CustomIcons";
import { Title20 } from "../common/Titlte";

const ShopHeader = ({ title }) => {
  return (
    <div className=" bg-[#F0F1F1] lg:px-6 px-4 lg:py-[18px] py-3 rounded-[16px] w-full flex items-center gap-4 ">
      <HomeIcon />
      <Title20 className={` font-medium!`}>
       {title}
      </Title20>
    </div>
  );
};

export default ShopHeader;
