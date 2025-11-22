import React from "react";
import HeadingSection from "../common/HeadingSection";
import { Link } from "react-router-dom";
import { categories } from "@/utils/data";
import CategoryCard from "../common/cards/CategoryCard";

const Categories = () => {
  return (
    <div className=" flex flex-col gap-[60px] section-padding-x">
      <div className=" flex flex-col">
        <HeadingSection
          labal={`Categories`}
          title={`Everything You Need, in One Basket`}
          text={`Discover fresh food, home care, and everyday items — all ready for your monthly delivery.`}
        />

        <div className=" flex justify-end items-end">
          <Link
            to={`#`}
            className="text-primaryColor font-medium underline text-lg "
          >
            View All Product
          </Link>
        </div>
      </div>

      <div className=" grid grid-cols-6 gap-4">
        {categories.map((item, index) => (
          <CategoryCard key={index} item={item} />
        ))}
      </div>
    </div>
  );
};

export default Categories;
