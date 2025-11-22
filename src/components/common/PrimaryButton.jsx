import React from "react";
import { Link } from "react-router-dom";

const PrimaryButton = ({ path, name, className }) => {
  return (
    <Link
      to={path}
      className={`
        ${className} 
        bg-primaryColor 
        p-3 
        rounded-[8px] 
        text-white 
        text-lg 
        font-medium 
        transition-all 
        duration-300 
        ease-in-out 
        hover:-translate-y-1 
        hover:bg-[#1E40AF] 
        shadow-md 
        hover:shadow-lg
      `}
    >
      {name}
    </Link>
  );
};

export default PrimaryButton;
