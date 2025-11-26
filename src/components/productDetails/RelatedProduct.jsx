"use client";
import React from "react";
import HeadingSection from "../common/HeadingSection";
import { products } from "@/utils/data";
import ProductCard from "../cards/ProductCard";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";

const RelatedProduct = () => {
  return (
    <div className="relative flex flex-col xlg:gap-[60px] md:gap-10 gap-3">
      <HeadingSection
        labal="Related Product"
        title="Explore Related Products"
      />

      {/* Custom Navigation Buttons */}
      <button className="swiper-button-prev-custom  md:flex absolute left-0 top-[50%] -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-primaryColor shadow-md hover:shadow-lg transition-all flex items-center justify-center">
        <ChevronLeft size={22} color="white" />
      </button>

      <button className="swiper-button-next-custom  md:flex absolute right-0 top-[50%] -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-primaryColor shadow-md hover:shadow-lg transition-all flex items-center justify-center">
        <ChevronRight size={22}  color="white"/>
      </button>

      {/* Product Slider */}
      <div>
        <Swiper
          modules={[Navigation]}
          navigation={{
            nextEl: ".swiper-button-next-custom",
            prevEl: ".swiper-button-prev-custom",
          }}
          spaceBetween={20}
          slidesPerView={4}
          breakpoints={{
            320: { slidesPerView: 1.2, spaceBetween: 12 },
            480: { slidesPerView: 1.5, spaceBetween: 14 },
            640: { slidesPerView: 2, spaceBetween: 16 },
            768: { slidesPerView: 2.5, spaceBetween: 18 },
            1024: { slidesPerView: 3, spaceBetween: 22 },
            1280: { slidesPerView: 4, spaceBetween: 24 },
          }}
        >
          {products.map((item, index) => (
            <SwiperSlide key={index}>
              <ProductCard item={item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default RelatedProduct;
