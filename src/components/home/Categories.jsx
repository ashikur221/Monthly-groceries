import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { categories } from "@/utils/data";
import CategoryCard from "../common/cards/CategoryCard";
import HeadingSection from "../common/HeadingSection";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

const Categories = () => {
  const swiperRef = useRef(null);

  return (
    <div className="flex flex-col gap-8 lg:gap-[60px] section-padding-x">
      <div className="flex flex-col">
        <HeadingSection
          labal={`Categories`}
          title={`Everything You Need, in One Basket`}
          text={`Discover fresh food, home care, and everyday items — all ready for your monthly delivery.`}
        />

        <div className="flex justify-center lg:justify-end items-end">
          <Link
            to={`/products`}
            className="bg-primaryColor font-medium text-white py-3 px-6 rounded-full text-lg"
          >
            View All Product
          </Link>
        </div>
      </div>

      {/* Swiper Slider with the working approach */}
      <div>
        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 16
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 20
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 24
            },
            1280: {
              slidesPerView: 5,
              spaceBetween: 24
            },
            1536: {
              slidesPerView: 6,
              spaceBetween: 24
            },
          }}
        >
          {categories.map((item, index) => (
            <SwiperSlide key={index}>
              <CategoryCard item={item} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom navigation buttons */}
        <div className="flex justify-end mt-4 gap-2">
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            className="p-2 rounded-full bg-primaryColor text-white hover:bg-primaryColor/80 transition-colors"
            aria-label="Previous slide"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            onClick={() => swiperRef.current?.slideNext()}
            className="p-2 rounded-full bg-primaryColor text-white hover:bg-primaryColor/80 transition-colors"
            aria-label="Next slide"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Categories;