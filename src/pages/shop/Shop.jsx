import Categories from "@/components/home/Categories";
import AllProduct from "@/components/shop/AllProduct";
import ShopHeader from "@/components/shop/ShopHeader";
import React from "react";

const Shop = () => {
  return (
    <div className="  marginTop min-h-screen flex flex-col xl:gap-[120px] lg:gap-[60px] gap-10">
     <div className="section-padding-x">
       <ShopHeader title={`Categories`} />
     </div>
      <Categories />
      <AllProduct/>
    </div>
  );
};

export default Shop;
