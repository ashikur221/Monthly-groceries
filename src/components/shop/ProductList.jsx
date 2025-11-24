import { products } from "@/utils/data";
import React from "react";
import ProductCard from "../cards/ProductCard";

const ProductList = () => {
  return (
    <div>
        <div className=" grid grid-cols-4 gap-6">
      {products.map((item, index) => (
        <ProductCard key={index} item={item} />
      ))}
    </div>
    </div>
  );
};

export default ProductList;
