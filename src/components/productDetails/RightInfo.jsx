import {
  Facebook,
  Heart,
  Linkedin,
  Minus,
  Plus,
  Share2,
  ShoppingCart,
  Twitter,
} from "lucide-react";
import React, { useState } from "react";

const RightInfo = () => {
  const [selectedWeight, setSelectedWeight] = useState("500gm");
  const [customWeightValue, setCustomWeightValue] = useState("");
  const [customUnit, setCustomUnit] = useState("gm");
  const [finalCustomWeight, setFinalCustomWeight] = useState("");
  const [quantity, setQuantity] = useState(1);

  const weights = ["500gm", "1kg", "2kg", "3kg", "Custom"];
  const units = ["gm", "kg", "mg", "lb"];

  // Apply custom weight
  const applyCustomWeight = () => {
    if (customWeightValue.trim() === "") return;

    const combined = `${customWeightValue} ${customUnit}`;
    setFinalCustomWeight(combined);
  };

  // Increase quantity
  const increaseQty = () => setQuantity((prev) => prev + 1);

  // Decrease quantity
  const decreaseQty = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  // Quantity input
  const handleQtyInput = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    setQuantity(value === "" ? "" : Number(value));
  };

  return (
    <div className="flex-1">
      {/* Category & Stock */}
      <div className="flex justify-between items-start mb-2">
        <span className="text-primaryColor text-sm font-semibold">Fruits</span>
        <span className="text-primaryColor text-sm font-semibold">
          In Stock
        </span>
      </div>

      {/* Title */}
      <h1 className="lg:text-4xl text-2xl  font-bold text-gray-900 mb-4">
        Apple Fresh & Healthy
      </h1>

      {/* Rating */}
      <div className="flex items-center gap-2 mb-4">
        <div className="flex text-yellow-400">
          {"★★★★★".split("").map((star, i) => (
            <span key={i} className="text-lg">
              ★
            </span>
          ))}
        </div>
        <span className="text-gray-700 text-sm">5.0 (345 reviews)</span>
      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm lg:mb-6 mb-3 leading-relaxed">
        Crisp, juicy, and naturally sweet apples packed with essential vitamins
        and fiber. Perfect for snacking, juicing, or adding freshness to any
        meal. 100% farm-fresh.
      </p>

      {/* Weight Selection */}
      <div className="lg:mb-6 mb-4">
        <label className="text-gray-700 font-semibold mb-3 block">
          Weight:
        </label>

        <div className="flex gap-2 flex-wrap">
          {weights.map((weight) => (
            <button
              key={weight}
              onClick={() => setSelectedWeight(weight)}
              className={`sm:px-4 px-3 py-2 rounded-lg font-medium transition-all ${
                selectedWeight === weight
                  ? "bg-primaryColor text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {weight}
            </button>
          ))}
        </div>

        {/* Custom Fields */}
        {selectedWeight === "Custom" && (
          <div className="mt-4 border lg:p-4 p-3 rounded-lg bg-gray-50">
            {/* Tip */}
            <div className="text-xs text-gray-600 mb-3 italic">
              Tip: Enter a value and select the unit, then click Apply.
            </div>

            {/* Custom Weight Value */}
            <div className="mb-3">
              <label className="text-sm text-gray-700 font-medium">
                Enter Custom Weight
              </label>
              <input
                type="text"
                placeholder="e.g., 750"
                value={customWeightValue}
                onChange={(e) => setCustomWeightValue(e.target.value)}
                className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primaryColor"
              />
            </div>

            {/* Unit Dropdown */}
            <div className="mb-3">
              <label className="text-sm text-gray-700 font-medium">Unit</label>
              <select
                value={customUnit}
                onChange={(e) => setCustomUnit(e.target.value)}
                className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primaryColor"
              >
                {units.map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </div>

            {/* Apply Button */}
            <button
              onClick={applyCustomWeight}
              className="bg-primaryColor text-white px-4 py-2 w-full rounded-lg font-medium hover:bg-purple-700 transition"
            >
              Apply
            </button>
          </div>
        )}
      </div>

      {/* Selected Weight Display */}
      <div className="bg-purple-100 text-primaryColor px-4 py-2 rounded-lg lg:mb-6 mb-4 font-medium text-center">
        Selected:{" "}
        {selectedWeight === "Custom"
          ? finalCustomWeight || "Enter custom weight"
          : selectedWeight}
      </div>

      {/* Quantity + Add to Basket */}
      <div className="flex gap-4 sm:flex-row flex-col  sm:items-center items-start  mb-6">
        {/* Quantity Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={decreaseQty}
            className="bg-primaryColor text-white p-2 rounded-lg hover:bg-purple-700"
          >
            <Minus size={20} />
          </button>

          <input
            type="text"
            value={quantity}
            onChange={handleQtyInput}
            className="w-20 text-center text-xl font-semibold border rounded-lg py-1"
          />

          <button
            onClick={increaseQty}
            className="bg-primaryColor text-white p-2 rounded-lg hover:bg-purple-700"
          >
            <Plus size={20} />
          </button>
        </div>

        {/* Add To Basket */}
        <button className="flex-1 p-3 bg-primaryColor text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-purple-700 transition">
          <ShoppingCart size={20} />
          Add To Basket
        </button>

        {/* Wishlist */}
        <button className="bg-gray-200 p-3 rounded-full hover:bg-gray-300 transition">
          <Heart size={24} className="text-gray-700" />
        </button>
      </div>

      {/* SKU & Tags */}
      <div className="border-t pt-4 mb-4">
        <p className="text-gray-600 text-sm mb-2">
          <span className="font-semibold">SKU:</span> GFD345DM85
        </p>
        <p className="text-gray-600 text-sm">
          <span className="font-semibold">Tags:</span>{" "}
          <span className="text-primaryColor hover:underline cursor-pointer">
            Apple,
          </span>{" "}
          <span className="text-primaryColor hover:underline cursor-pointer">
            Red Fruits
          </span>
        </p>
      </div>

      {/* Social Share */}
      <div className="flex items-center gap-4">
        <span className="text-primaryColor font-semibold text-sm">Share:</span>
        <button className="text-gray-600 hover:text-blue-600">
          <Facebook size={20} />
        </button>
        <button className="text-gray-600 hover:text-blue-400">
          <Twitter size={20} />
        </button>
        <button className="text-gray-600 hover:text-blue-700">
          <Linkedin size={20} />
        </button>
        <button className="text-gray-600 hover:text-red-600">
          <Share2 size={20} />
        </button>
      </div>
    </div>
  );
};

export default RightInfo;
