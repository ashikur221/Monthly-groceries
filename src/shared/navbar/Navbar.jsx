import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "@/assets/images/logo.png";
import { navIcons, navLinks } from "@/utils/data";
import PrimaryButton from "@/components/common/PrimaryButton";
import { ImageProvider } from "@/lib/ImageProvider";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <header
        className={`w-full sticky top-0 z-50 px-16 sm:section-padding-x py-4 lg:py-6 flex justify-between items-center transition-all duration-500 ${scrolled
          ? "backdrop-blur-lg bg-white/40 border-b border-white/30 shadow-[0_0_20px_rgba(29,79,214,0.3)]"
          : "bg-transparent"
          }`}
      >
        {/* Logo */}
        <Link to={`/`} className="z-60">
          <img
            src={ImageProvider.NavLogo}
            alt="Logo"
            className="rounded-[16px] object-cover w-10 h-10 sm:w-12 sm:h-12 lg:w-auto lg:h-auto"
          />
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
          {navLinks?.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>
                `text-base xl:text-lg font-medium transition-colors duration-300 ${isActive
                  ? "text-primaryColor"
                  : "text-black hover:text-primaryColor"
                }`
              }
            >
              {item?.labal}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Icons & Button */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          <div className="flex items-center gap-2 xl:gap-3">
            {navIcons.map((item, index) => (
              <span
                key={index}
                className="w-10 h-10 xl:w-[42px] xl:h-[42px] border border-secondaryColor rounded-full flex justify-center items-center hover:bg-primaryColor hover:text-white transition-all duration-300 cursor-pointer"
              >
                <item.labal className="text-sm xl:text-base" />
              </span>
            ))}
          </div>
          <div className="hidden xl:block">
            <PrimaryButton path={`#`} name={`Start Your Monthly Basket`} />
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden flex flex-col justify-center items-center w-10 h-10 relative z-60"
          onClick={toggleMobileMenu}
        >
          <span
            className={`w-6 h-0.5 bg-black transition-all duration-300 ${isMobileMenuOpen ? "rotate-45 translate-y-1" : "-translate-y-1"
              }`}
          ></span>
          <span
            className={`w-6 h-0.5 bg-black transition-all duration-300 ${isMobileMenuOpen ? "opacity-0" : "opacity-100"
              }`}
          ></span>
          <span
            className={`w-6 h-0.5 bg-black transition-all duration-300 ${isMobileMenuOpen ? "-rotate-45 -translate-y-1" : "translate-y-1"
              }`}
          ></span>
        </button>

        {/* Mobile Menu Overlay */}
        <div
          className={`lg:hidden fixed inset-0 bg-white/95 backdrop-blur-lg z-50 transition-all duration-500 ${isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
            }`}
        >
          {/* Mobile Menu Content */}
          <div className="flex flex-col items-center justify-center h-full gap-12">
            {/* Mobile Nav Links */}
            <nav className="flex flex-col items-center gap-8">
              {navLinks?.map((item, index) => (
                <NavLink
                  key={index}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `text-2xl font-medium transition-colors duration-300 ${isActive
                      ? "text-primaryColor"
                      : "text-black hover:text-primaryColor"
                    }`
                  }
                >
                  {item?.labal}
                </NavLink>
              ))}
            </nav>

            {/* Mobile Icons & Button */}
            <div className="flex flex-col items-center gap-8">
              <div className="flex items-center gap-4">
                {navIcons.map((item, index) => (
                  <span
                    key={index}
                    className="w-12 h-12 border border-secondaryColor rounded-full flex justify-center items-center hover:bg-primaryColor hover:text-white transition-all duration-300 cursor-pointer"
                  >
                    <item.labal className="text-lg" />
                  </span>
                ))}
              </div>
              <PrimaryButton
                path={`#`}
                name={`Start Your Monthly Basket`}
                onClick={() => setIsMobileMenuOpen(false)}
              />
            </div>
          </div>

          {/* Close Button */}
          {/* <button
            className="absolute top-6 right-4 text-2xl p-2"
            onClick={toggleMobileMenu}
          >
            ✕
          </button> */}
        </div>
      </header>
    </>
  );
};

export default Navbar;