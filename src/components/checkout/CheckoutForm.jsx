"use client";
import React from "react";
import { User } from "lucide-react";
import { Title24 } from "../common/Titlte";
import { MdPayment } from "react-icons/md";

const CheckoutForm = () => {
  return (
    <div className="px-4">
      {/* Page Title */}
      <h1 className="text-[28px] font-semibold text-gray-800 mb-6">
        Checkout – Complete  
        <span className="font-normal"> Your Order</span>
      </h1>

      {/* Coupon */}
      <p className="text-sm text-gray-600 mb-6">
        Have a coupon?{" "}
        <span className="text-blue-500 cursor-pointer">
          Click here to enter your code
        </span>
      </p>

      {/* Customer Info Heading */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-12 h-12 bg-[#A342BE] rounded-full flex justify-center items-center">
          <User size={24} className="text-white" />
        </div>
        <Title24>Customer Information</Title24>
      </div>

      <p className="text-sm text-black mb-4">
        Please provide your contact details
      </p>

      {/* Form */}
      <div className="space-y-5">

        {/* Name */}
        <div className="flex flex-col gap-1">
          <label className="text-lg font-medium text-black">Name</label>
          <input
            type="text"
            placeholder="Enter your name…"
            className="w-full border rounded-md p-6 text-sm bg-[#F0F1F1] focus:outline-none focus:border-black"
          />
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1">
          <label className="text-lg font-medium text-black">Email Address</label>
          <input
            type="email"
            placeholder="Enter your email…"
            className="w-full border rounded-md p-6 text-sm bg-[#F0F1F1] focus:outline-none focus:border-black"
          />
        </div>

        {/* Phone */}
        <div className="flex flex-col gap-1">
          <label className="text-lg font-medium text-black">Phone Number</label>
          <input
            type="text"
            placeholder="Enter your number…"
            className="w-full border rounded-md p-6 text-sm bg-[#F0F1F1] focus:outline-none focus:border-black"
          />
        </div>

        {/* Street Address */}
        <div className="flex flex-col gap-1">
          <label className="text-lg font-medium text-black">Street Address</label>
          <input
            type="text"
            placeholder="House / Flat No., Street Name"
            className="w-full border rounded-md p-6 text-sm bg-[#F0F1F1] focus:outline-none focus:border-black"
          />
        </div>

        {/* Country */}
        <div className="flex flex-col gap-1">
          <label className="text-lg font-medium text-black">Country / Region</label>
          <select className="w-full border rounded-md p-6 text-sm bg-[#F0F1F1] text-gray-600 focus:outline-none focus:border-black">
            <option>Bangladesh</option>
          </select>
        </div>

        {/* City */}
        <div className="flex flex-col gap-1">
          <label className="text-lg font-medium text-black">Town / City</label>
          <input
            type="text"
            placeholder="e.g. Gulshan, Dhaka"
            className="w-full border rounded-md p-6 text-sm bg-[#F0F1F1] focus:outline-none focus:border-black"
          />
        </div>

        {/* District */}
        <div className="flex flex-col gap-1">
          <label className="text-lg font-medium text-black">District</label>
          <select className="w-full border rounded-md p-6 text-sm bg-[#F0F1F1] text-gray-600 focus:outline-none focus:border-black">
            <option>Select District</option>
            <option>Dhaka</option>
            <option>Chattogram</option>
            <option>Rajshahi</option>
            <option>Sylhet</option>
          </select>
        </div>

        {/* Postcode */}
        <div className="flex flex-col gap-1">
          <label className="text-lg font-medium text-black">Postcode / ZIP (optional)</label>
          <input
            type="text"
            placeholder="Bangladesh"
            className="w-full border rounded-md p-6 text-sm bg-[#F0F1F1] focus:outline-none focus:border-black"
          />
        </div>

        {/* Notes */}
        <div className="flex flex-col gap-1">
          <label className="text-lg font-medium text-black">Order notes (optional)</label>
          <textarea
            rows="4"
            placeholder="Notes: Office, Shop, or Special instructions"
            className="w-full border rounded-md p-6 text-sm bg-[#F0F1F1] focus:outline-none focus:border-black"
          ></textarea>
        </div>

        {/* Save Checkbox */}
        <div className="flex items-center gap-2 mt-2">
          <input type="checkbox" className="w-4 h-4 cursor-pointer" />
          <span className="text-sm text-gray-600">
            Save this information for next time
          </span>
        </div>
      </div>

      {/* Payment Section */}
      <div className="flex items-center gap-2 mt-10 mb-4">
        <div className="w-12 h-12 bg-primaryColor rounded-full flex justify-center items-center">
          <MdPayment size={24} className="text-white" />
        </div>
        <Title24>Payment Method</Title24>
      </div>

      <div className="space-y-3">

        {/* COD */}
        <label className="border rounded-md p-6 flex justify-between items-center cursor-pointer bg-[#F0F1F1]">
          <div>
            <p className="font-medium text-sm">Cash on Delivery (COD)</p>
            <p className="text-xs text-gray-500">
              Pay when your product arrives
            </p>
          </div>
          <input type="radio" name="payment" defaultChecked />
        </label>

        {/* Stripe */}
        <label className="border rounded-md p-6 flex justify-between items-center cursor-pointer bg-[#F0F1F1]">
          <div>
            <p className="font-medium text-sm">Stripe</p>
            <p className="text-xs text-gray-500">
              Make a secure online payment
            </p>
          </div>
          <input type="radio" name="payment" />
        </label>
      </div>
    </div>
  );
};

export default CheckoutForm;
