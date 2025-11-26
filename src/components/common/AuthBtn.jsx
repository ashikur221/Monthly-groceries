import React from "react";
import { Link } from "react-router-dom";

const AuthBtn = ({ className, name }) => {
  return (
    <button
      type="submit"
      className={`${className} bg-[#A342BE] w-full duration-300 hover:opacity-90 px-6 py-4 rounded-lg text-white flex font-semibold justify-center items-center text-base`}
    >
      {name}
    </button>
  );
};

export default AuthBtn;
