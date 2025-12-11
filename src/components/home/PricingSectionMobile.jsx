import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, EffectCoverflow } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import { ImageProvider } from "@/lib/ImageProvider";

import { ShoppingCart, Package, Check } from 'lucide-react';


const PricingSectionMobile = () => {
    const prevRef = useRef(null);
    const nextRef = useRef(null);



    const plans = [
        {
            id: 1,
            icon: ShoppingCart,
            iconBg: 'bg-purple-100',
            iconColor: 'text-purple-600',
            badge: 'PERFECT FOR BUSY FAMILIES',
            badgeColor: 'text-purple-600',
            title: 'Weekly Essentials Box',
            subtitle: 'Fresh veggies, fruits & daily staples',
            price: 'From $49/Week',
            buttonText: 'Subscribe Now',
            buttonClass: 'bg-purple-600 hover:bg-purple-700',
            toggleText: 'What You Will Get',
            features: [
                'Feature 01',
                'Feature 02',
                'Feature 03',
                'Feature 04'
            ],
            featured: false
        },
        {
            id: 2,
            icon: Package,
            iconBg: 'bg-white',
            iconColor: 'text-white',
            badge: 'RESTOCK ONCE, ENJOY ALL MONTHLY',
            badgeColor: 'text-white',
            title: 'Monthly Pantry Pack',
            subtitle: 'Long-lasting goods + snacks',
            price: 'From $49/Week',
            buttonText: 'Get This Plan',
            buttonClass: 'bg-white hover:bg-gray-100 text-purple-600',
            toggleText: 'What You Will Get',
            features: [
                'Feature 01',
                'Feature 02',
                'Feature 03',
                'Feature 03',
                'Feature 04',
                'Feature 04'
            ],
            featured: true
        },
        {
            id: 3,
            icon: ShoppingCart,
            iconBg: 'bg-purple-100',
            iconColor: 'text-purple-600',
            badge: 'CHOOSE YOUR OWN ITEMS',
            badgeColor: 'text-purple-600',
            title: 'Custom Plan',
            subtitle: 'Fresh veggies, fruits & daily staples',
            price: 'From $49/Week',
            buttonText: 'Subscribe Now',
            buttonClass: 'bg-purple-600 hover:bg-purple-700',
            toggleText: 'What You Will Get',
            features: [
                'Feature 01',
                'Feature 02',
                'Feature 03',
                'Feature 04'
            ],
            featured: false
        }
    ];

    return (
        <>
            {/* Slider Container */}
            <div className="relative mt-10">
                {/* Custom Navigation Buttons */}
                {/* <button
                    ref={prevRef}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white rounded-full p-3 shadow-lg hover:bg-gray-50 transition-colors"
                    aria-label="Previous testimonial"
                >
                    <ChevronLeft className="w-6 h-6 text-gray-700" />
                </button>

                <button
                    ref={nextRef}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white rounded-full p-3 shadow-lg hover:bg-gray-50 transition-colors"
                    aria-label="Next testimonial"
                >
                    <ChevronRight className="w-6 h-6 text-gray-700" />
                </button> */}

                {/* Swiper Slider */}
                <Swiper
                    modules={[Autoplay, Navigation, Pagination, EffectCoverflow]}
                    effect="coverflow"
                    grabCursor={true}
                    centeredSlides={true}
                    slidesPerView={3}
                    initialSlide={1}
                    // loop={true}
                    // autoplay={{
                    //     delay: 3500,
                    //     disableOnInteraction: false,
                    // }}
                    coverflowEffect={{
                        rotate: 0,
                        stretch: 0,
                        depth: 100,
                        modifier: 2.5,
                        slideShadows: false,
                    }}
                    pagination={{
                        clickable: true,
                        bulletActiveClass: '!bg-purple-600',
                        bulletClass: 'swiper-pagination-bullet !bg-gray-300'
                    }}
                    navigation={{
                        prevEl: prevRef.current,
                        nextEl: nextRef.current,
                    }}
                    onBeforeInit={(swiper) => {
                        swiper.params.navigation.prevEl = prevRef.current;
                        swiper.params.navigation.nextEl = nextRef.current;
                    }}
                    breakpoints={{
                        320: { slidesPerView: 1.2 },
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    className="pb-16 px-4"
                >
                    


                    {plans.map((plan, index) => {
                        const IconComponent = plan.icon;

                        return (
                            <SwiperSlide key={index} className="!flex !justify-center">
                                <div
                                    key={plan.id}
                                    className={`relative ${plan.featured
                                        ? 'bg-gradient-to-br from-purple-600 to-purple-500 text-white lg:scale-110 lg:shadow-2xl'
                                        : 'bg-white text-gray-900'
                                        } rounded-3xl p-8 transition-transform hover:scale-105`}
                                >
                                    {/* Icon */}
                                    <div className="flex justify-center mb-6">
                                        <div
                                            className={`${plan.iconBg} ${plan.featured ? 'bg-white/20' : ''
                                                } w-16 h-16 rounded-2xl flex items-center justify-center`}
                                        >
                                            <IconComponent
                                                className={`w-8 h-8 ${plan.featured ? 'text-white' : plan.iconColor
                                                    }`}
                                            />
                                        </div>
                                    </div>

                                    {/* Badge */}
                                    <p
                                        className={`text-xs font-semibold text-center mb-3 ${plan.featured ? 'text-white' : plan.badgeColor
                                            }`}
                                    >
                                        {plan.badge}
                                    </p>

                                    {/* Title */}
                                    <h3
                                        className={`text-2xl font-bold text-center mb-2 ${plan.featured ? 'text-white' : 'text-gray-900'
                                            }`}
                                    >
                                        {plan.title}
                                    </h3>

                                    {/* Subtitle */}
                                    <p
                                        className={`text-sm text-center mb-6 ${plan.featured ? 'text-white/90' : 'text-gray-600'
                                            }`}
                                    >
                                        {plan.subtitle}
                                    </p>

                                    {/* Price */}
                                    <h2
                                        className={`text-3xl font-bold text-center mb-6 ${plan.featured ? 'text-white' : 'text-gray-900'
                                            }`}
                                    >
                                        {plan.price}
                                    </h2>

                                    {/* Button */}
                                    <button
                                        className={`w-full ${plan.buttonClass} ${plan.id === 2 ? "text-purple-600" : "text-white"}  font-semibold py-3 px-6 rounded-full transition-colors mb-6`}
                                    >
                                        {plan.buttonText}
                                    </button>

                                    {/* Toggle Text */}
                                    <div className="flex items-center justify-center gap-3 mb-6">
                                        <div
                                            className={`h-px flex-1 ${plan.featured ? 'bg-white/30' : 'bg-gray-300'
                                                }`}
                                        ></div>
                                        <span
                                            className={`text-sm ${plan.featured ? 'text-white/90' : 'text-gray-600'
                                                }`}
                                        >
                                            {plan.toggleText}
                                        </span>
                                        <div
                                            className={`h-px flex-1 ${plan.featured ? 'bg-white/30' : 'bg-gray-300'
                                                }`}
                                        ></div>
                                    </div>

                                    {/* Features List */}
                                    <ul className="space-y-3">
                                        {plan.features.map((feature, index) => (
                                            <li key={index} className="flex items-center gap-3">
                                                <div
                                                    className={`${plan.featured
                                                        ? 'bg-white/20'
                                                        : 'bg-purple-100'
                                                        } w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0`}
                                                >
                                                    <Check
                                                        className={`w-4 h-4 ${plan.featured ? 'text-white' : 'text-purple-600'
                                                            }`}
                                                    />
                                                </div>
                                                <span
                                                    className={`text-sm ${plan.featured ? 'text-white' : 'text-gray-700'
                                                        }`}
                                                >
                                                    {feature}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </SwiperSlide>
                        );
                    })}

                </Swiper>
            </div>
        </>
    );
};

export default PricingSectionMobile;