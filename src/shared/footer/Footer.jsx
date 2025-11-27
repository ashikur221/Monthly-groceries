import { ImageProvider } from '@/lib/ImageProvider';
import React from 'react'
import { FaDribbble, FaFacebook, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const Footer = () => {
  const linkSections = [
    {
      title: "Site Map",
      links: ["Home", "Shop", "Categories", "Blog", "Contact Us", "FAQs"]
    },
    {
      title: "Quick Links",
      links: ["How Shopping Works", "Delivery Information", "Payment Options", "Terms & Conditions", "Privacy Policy"]
    },
    {
      title: "Our Company",
      links: ["About Us", "Careers ", "Become a Partner", "Customer Support"]
    },
    {
      title: "Connect",
      links: ["+1 (234) 567-8900", "info@quickcart.com ", "123 green energy  Blvd clean city , CC 14532"]
    }
  ];
  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-10 border bg-[#FDF5FF]">
      <div className="flex flex-col md:flex-row items-start justify-between gap-20 py-10 border-b border-gray-500/30 text-gray-500">
        <div>
          <img className="w-34 md:w-32" src={ImageProvider.NavLogo} alt="dummyLogoColored" />
          <p className="max-w-[410px] mt-6">
            We make grocery shopping simple, fast, and fresh — so you can spend more time on what really matters.
          </p>
          <div className="flex items-center gap-4 mt-6">
            <FaFacebook className='text-3xl text-purple-500' />
            <FaXTwitter className='text-3xl text-purple-500' />
            <FaLinkedin className='text-3xl text-purple-500' />
            <FaDribbble className='text-3xl text-purple-500' />
          </div>
        </div>
        <div className="flex flex-wrap justify-between w-full  gap-5">
          {linkSections.map((section, index) => (
            <div key={index}>
              <h3 className="font-semibold text-base text-gray-900 md:mb-5 mb-2">{section?.title}</h3>
              <ul className="text-sm space-y-3">
                {section?.links.map((link, i) => (
                  <li key={i}>
                    <a href="#" className="hover:underline transition">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col lg:flex-row justify-between items-center">
        <p className="py-4 text-sm text-gray-500/80">
          Copyright 2025 © 2025 QuickCart. All rights reserved.
        </p>
        <p className="text-sm text-gray-500/80">
          Privacy Policy | Terms & Conditions
        </p>
      </div>
    </div>
  )
}

export default Footer