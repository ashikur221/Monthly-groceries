import CartProducts from "@/components/cart/CartProducts";
import ShopHeader from "@/components/shop/ShopHeader";
import React from "react";

const Cart = () => {
  return (
    <div className=" flex flex-col gap-[60px] section-padding-x marginTop">
      <ShopHeader title={`Shop Now/Details`} />
      <CartProducts />
    </div>
  );
};

export default Cart;
