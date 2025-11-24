import CheckoutForm from "@/components/checkout/CheckoutForm";
import OrderSummary from "@/components/checkout/OrderSummary";
import ShopHeader from "@/components/shop/ShopHeader";
import React from "react";

const CheckoutPage = () => {
  return (
    <div className=" section-padding-x marginTop flex flex-col gap-[120px]">
      <ShopHeader title={`Checkout`} />

      <div className=" flex w-full gap-20 ">
        <div className=" w-1/2">
          <CheckoutForm />
        </div>

        <div className=" w-1/2">
          <OrderSummary />
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
