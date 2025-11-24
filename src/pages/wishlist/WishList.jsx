import ShopHeader from "@/components/shop/ShopHeader";
import WishListProduct from "@/components/wishList/WishListProduct";
import React from "react";

const WishList = () => {
  return (
    <div className=" flex flex-col gap-[60px] section-padding-x marginTop">
      <ShopHeader title={`Shop Now/Details`} />
      <WishListProduct />
    </div>
  );
};

export default WishList;
