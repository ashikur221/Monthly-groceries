import React from "react";
import { FaHeartCirclePlus } from "react-icons/fa6";
import { Title14, Title18, Title24, Title32 } from "../common/Titlte";
import { Rating } from "../common/CustomIcons";
import { LuShoppingCart } from "react-icons/lu";
import { Link } from "react-router-dom";

const ProductCard = ({ item }) => {
  return (
    <div className="relative group flex flex-col gap-3 border border-[#ECECED] rounded-[12px]  duration-300">
      {/* Ribbon */}
      {item?.offer && (
        <div className="w-[46px] absolute -top-4 left-0 z-20">
          <div className="bg-[#FFB868] text-white text-center py-2 font-medium relative">
            <span className="block text-sm">Offer</span>
            <span className="block text-base font-bold">{item.offer}</span>

            <div className="absolute left-0 right-0 mx-auto -bottom-2 w-0 h-0 border-l-[20px] border-r-[20px] border-t-[10px] border-transparent border-t-[#FFB868]" />
            <div className="absolute top-0 right-0 w-0 h-0 border-l-[12px] border-t-[12px] border-transparent border-t-[#FFD9A8]" />
          </div>
        </div>
      )}

      {/* Wishlist */}
      <div className="absolute top-4 right-6 p-2 rounded-full bg-primaryColor flex justify-center items-center z-20">
        <FaHeartCirclePlus size={24} color="white" />
      </div>

      {/* Image */}
      <div className="flex justify-center items-center xlg:p-10 p-4">
        <img
          src={item.image}
          alt="product"
          className="w-[305px] h-auto object-cover rounded-2xl"
        />
      </div>

      {/* Product Details */}
      <div className="px-6 pb-6 flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <Title14 className="text-primaryColor">{item?.category}</Title14>

            <div className="flex items-center gap-2 justify-between">
              <Title24>{item.name}</Title24>
              <div className="flex items-center gap-1">
                <span>
                  <Rating />
                </span>
                <Title18 className="font-normal text-secondaryColor">
                  {item.rating}
                </Title18>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Title14 className="text-secondaryColor font-normal">
              Per/kg
            </Title14>
            <Title32 className="font-bold">$ {item.price}</Title32>
          </div>
        </div>

        {/* Add to Basket */}
        <button className="bg-primaryColor p-3 w-full rounded-lg flex justify-center gap-3 items-center text-white font-medium text-center relative z-30">
          <LuShoppingCart size={24} color="white" />
          <Title18 className="text-white font-medium">Add to Basket</Title18>
        </button>
      </div>

      {/* 🔥 Hover Overlay (Blur + Dark) */}
      <div
        className="
        absolute inset-0 
        bg-black/50 backdrop-blur-sm 
        opacity-0 group-hover:opacity-100 
        duration-300 
        flex flex-col justify-center items-center 
        text-white z-10 
      
      "
      >
        <p className="text-lg font-medium mb-2">Add to Shopping Basket</p>
        <Link
          to={`/product-details/1`}
          className="text-sm font-medium bg-white mt-6 text-black py-2 px-3 flex justify-center items-center rounded-sm "
        >
          Details &gt;&gt;
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
