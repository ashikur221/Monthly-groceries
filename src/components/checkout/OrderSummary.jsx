"use client";
import React from "react";
import { Title24 } from "../common/Titlte";
import { FaJediOrder } from "react-icons/fa";
import { OrderIcon } from "../common/CustomIcons";

const OrderSummary = () => {
  return (
    <div className=" w-full  bg-white shadow-sm border rounded-2xl p-6">
      {/* Header */}
      <div className="flex items-center justify-center gap-3 mb-6">
        <div className="w-12 h-12 bg-primaryColor rounded-full flex items-center justify-center">
          <span className="text-primaryColor text-xl">
            <OrderIcon/>
          </span>
        </div>
        <div>
          <Title24 className={`text-black!`}>
            Your Order Summary
          </Title24>
          <p className="text-base text-[#00160A]">
            Please provide your contact details
          </p>
        </div>
      </div>

      {/* Product List */}
      <div className="flex justify-between text-lg font-medium border-b pb-3">
        <p>Product</p>
        <p>Subtotal</p>
      </div>

      {/* Items */}
      <div className="mt-3 space-y-4">
        {/* Item 1 */}
        <div className="flex justify-between text-base">
          <div>
            <p className="text-black">Chocolate Cookies</p>
            <p className="text-gray-500 text-sm">Qty: 1</p>
          </div>
          <Title24>
            $2.50
          </Title24>
        </div>

        {/* Item 2 */}
        <div className="flex justify-between text-base">
          <div>
            <p className="text-black">Fresh Milk (1L)</p>
            <p className="text-gray-500 text-xs">Qty: 2</p>
          </div>
          <Title24>
            $8.00
          </Title24>
        </div>

        {/* Item 3 */}
        <div className="flex justify-between text-base">
          <div>
            <p className="text-black">Apples (1kg)</p>
            <p className="text-gray-500 text-xs">Qty: 1</p>
          </div>
          <Title24>
            $3.20
          </Title24>
        </div>
      </div>

      {/* Subtotal */}
      <div className="border-t mt-4 pt-4 space-y-2 text-base">
        <div className="flex justify-between">
          <p className="text-gray-700">Subtotal</p>
          <p className="text-gray-700">$117.0</p>
        </div>

        <div className="flex justify-between text-base">
          <p className="text-gray-700">Delivery</p>
          <p className="text-green-600 font-medium">Free</p>
        </div>
      </div>

      {/* Total */}
      <div className="border-t mt-4 pt-4 flex justify-between text-[20px] ">
        <p className="text-black font-medium">Total</p>
        <p className="text-purple-600 font-semibold text-lg">$15.20</p>
      </div>

      {/* Shipping Options */}
      <div className="mt-6">
        <p className="text-gray-800 font-semibold mb-3">Shipping</p>

        <div className="space-y-4 text-sm">

          {/* Free Delivery */}
          <label className="flex justify-between items-start cursor-pointer">
            <div className="flex items-start gap-2">
              <input type="radio" name="shipping" defaultChecked />
              <div>
                <p className="font-medium">Free Delivery</p>
                <p className="text-gray-500 text-xs">For orders above $25</p>
              </div>
            </div>
            <p className="text-green-600 font-medium">Free</p>
          </label>

          {/* Standard Delivery */}
          <label className="flex justify-between items-start cursor-pointer">
            <div className="flex items-start gap-2">
              <input type="radio" name="shipping" />
              <div>
                <p className="font-medium">Standard Delivery</p>
                <p className="text-gray-500 text-xs">3–5 business days</p>
              </div>
            </div>
            <p>$2.00</p>
          </label>

          {/* Express Delivery */}
          <label className="flex justify-between items-start cursor-pointer">
            <div className="flex items-start gap-2">
              <input type="radio" name="shipping" />
              <div>
                <p className="font-medium">Express Delivery</p>
                <p className="text-gray-500 text-xs">1–2 business days</p>
              </div>
            </div>
            <p>$5.00</p>
          </label>
        </div>
      </div>

      {/* Final Total */}
      <div className="border-t mt-5 pt-4 flex justify-between">
        <p className="text-gray-700 font-medium">Total</p>
        <p className="text-primaryColor font-semibold text-lg">$17.20</p>
      </div>

      {/* Checkout Button */}
      <button className="w-full mt-6 bg-primaryColor  text-white py-3 rounded-xl font-semibold text-sm">
        Proceed Checkout
      </button>

      {/* Footer Note */}
      <div className="flex flex-col items-center gap-1 mt-4">
        <span className="text-gray-400 text-xl">🔒</span>
        <p className="text-gray-400 text-xs text-center">
          Your personal details are safe with us.
          <br />
          Payments are processed securely.
        </p>
      </div>
    </div>
  );
};

export default OrderSummary;
