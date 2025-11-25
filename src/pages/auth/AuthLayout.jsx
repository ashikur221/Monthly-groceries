import React from "react";

const AuthLayout = ({ children, className }) => {
  return (
    <div
      style={{
        background: "linear-gradient(106deg, #F9E5FF 0.29%, #FDF5FF 99.71%)",
      }}
      className=" flex items-center gap-20 section-padding-x section-padding-y min-h-screen"
    >
      <div className=" w-1/2">{children}</div>
      <div className=" w-1/2 flex ">


      </div>
    </div>
  );
};

export default AuthLayout;
