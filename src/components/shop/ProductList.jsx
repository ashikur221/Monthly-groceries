import { products } from "@/utils/data";
import React from "react";
import ProductCard from "../cards/ProductCard";

const ProductList = () => {
  return (
    <div>
      <div className=" grid xl:grid-cols-4 xmd:grid-cols-3 sm:grid-cols-2 lg:gap-6 gap-3.5">
        {products.map((item, index) => (
          <ProductCard key={index} item={item} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
