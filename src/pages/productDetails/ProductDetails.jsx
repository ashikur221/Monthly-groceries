import DetailsRowOne from "@/components/productDetails/DetailsRowOne";
import ProductTabSection from "@/components/productDetails/ProductTabSection";
import RelatedProduct from "@/components/productDetails/RelatedProduct";
import ShopHeader from "@/components/shop/ShopHeader";
import React from "react";

const ProductDetails = () => {
  return (
    <div className=" marginTop section-padding-x flex flex-col xl:gap-[120px] lg:gap-20 gap-10">
      <ShopHeader title={`Shop Now/Details`} />
      <DetailsRowOne />
      <ProductTabSection />
      <RelatedProduct />
    </div>
  );
};

export default ProductDetails;
