import { Title20, Title48 } from "@/components/common/Titlte";
import React from "react";
import BikeImage from "@/assets/images/bike.png"

const AuthLayout = ({ children, className }) => {
  return (
    <div
      style={{
        background: "linear-gradient(106deg, #F9E5FF 0.29%, #FDF5FF 99.71%)",
      }}
      className=" flex lg:flex-row flex-col items-center xlg:gap-20 gap-10 section-padding-x section-padding-y min-h-screen"
    >
      <div className=" lg:w-1/2 w-full">{children}</div>
      <div className=" w-1/2 lg:flex hidden flex-col gap-12 ">
        <div className=" flex flex-col gap-6">
          <Title48>
            Get Fresh Groceries Delivered to Your Door — Fast and Easy!
          </Title48>
          <Title20 className={`text-[#333741]!`}>
            Shop once. Relax all week.
          </Title20>
        </div>
        <img src={BikeImage} alt="Bike" />
      </div>
    </div>
  );
};

export default AuthLayout;
