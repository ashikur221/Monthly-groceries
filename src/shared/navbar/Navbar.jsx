import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "@/assets/images/logo.png";
import { navIcons, navLinks } from "@/utils/data";
import PrimaryButton from "@/components/common/PrimaryButton";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`w-full sticky top-0 z-50 section-padding-x py-6 flex justify-between items-center transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-lg bg-white/40 border-b border-white/30 shadow-[0_0_20px_rgba(29,79,214,0.3)]"
          : "bg-transparent"
      }`}
    >
      {/* Logo */}
      <Link to={`/`}>
        <img
          src={logo}
          alt="Logo"
          className="w-[76px] h-[81px] rounded-[16px] object-cover"
        />
      </Link>

      {/* Nav Links */}
      <nav className="flex items-center gap-10">
        {navLinks?.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            className={({ isActive }) =>
              `text-lg font-medium transition-colors duration-300 ${
                isActive
                  ? "text-primaryColor"
                  : "text-black hover:text-primaryColor"
              }`
            }
          >
            {item?.labal}
          </NavLink>
        ))}
      </nav>

      {/* Icons & Button */}
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3">
          {navIcons.map((item, index) => (
            <span
              key={index}
              className="w-[42px] h-[42px] border border-secondaryColor rounded-full flex justify-center items-center hover:bg-primaryColor hover:text-white transition-all duration-300"
            >
              <item.labal />
            </span>
          ))}
        </div>
        <PrimaryButton path={`#`} name={`Start Your Monthly Basket`} />
      </div>
    </header>
  );
};

export default Navbar;
