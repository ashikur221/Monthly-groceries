import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { ShoppingCart, ListChecks, Calendar, Truck } from 'lucide-react';

const ShoppingWorkMobile = () => {
    const swiperRef = useRef(null);
    const steps = [
        {
            number: '1',
            icon: ShoppingCart,
            title: 'Browse & Choose Products',
            description: 'Browse our wide range of fresh groceries and add your favorites to the cart.'
        },
        {
            number: '2',
            icon: ListChecks,
            title: 'Customize Your Order',
            description: 'Select quantities, switch brands, or create a recurring grocery list that fits your needs.'
        },
        {
            number: '3',
            icon: Calendar,
            title: 'Schedule Your Delivery',
            description: 'Pick a time that works for you — weekly, bi-weekly, or monthly deliveries made easy.'
        },
        {
            number: '4',
            icon: Truck,
            title: 'Relax & Receive Fresh Groceri...',
            description: 'Sit back and enjoy — your groceries arrive fresh, right to your doorstep.'
        }
    ];
    return (
        <div>
            {/* Swiper Slider with the working approach */}
            <div className=''>
                <Swiper
                    modules={[Navigation]}
                    spaceBetween={20}
                    onSwiper={(swiper) => {
                        swiperRef.current = swiper;
                    }}
                    className=''
                    breakpoints={{
                        640: {
                            slidesPerView: 1,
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
                            slidesPerView: 2,
                            spaceBetween: 24
                        },
                    }}
                >
                    {steps.map((step, index) => {
                        const IconComponent = step.icon;
                        return (
                            <SwiperSlide key={index} className='my-10'>
                                <div
                                    key={step.number}
                                    className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow relative"
                                >
                                    {/* Number - Centered at top */}
                                    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-white  rounded-full flex items-center justify-center text-purple-600 font-bold text-4xl">
                                        {step.number}
                                    </div>

                                    {/* Icon */}
                                    <div className="flex justify-center mb-6 pt-4">
                                        <div className="w-16 h-16 border-2 border-purple-300 rounded-2xl flex items-center justify-center">
                                            <IconComponent className="w-8 h-8 text-purple-600" />
                                        </div>
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
                                        {step.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-gray-600 leading-relaxed text-center">
                                        {step.description}
                                    </p>
                                </div>
                            </SwiperSlide>
                        );
                    })}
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

export default ShoppingWorkMobile;