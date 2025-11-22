import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, EffectCoverflow } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import HeadingSection from "../common/HeadingSection";

export default function TestimonialSlider() {
    const prevRef = useRef(null);
    const nextRef = useRef(null);

    const testimonials = [
        {
            id: 1,
            name: "Mohammed Ahameed",
            handle: "@MohammedAhameed",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
            text: "The site used to be confusing, but now! The interface is everything I need in one place.",
        },
        {
            id: 2,
            name: "Maira Rahman",
            handle: "@Sarah_Rahman",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
            text: "GroBasket has completely simplified my weekly shopping! I just set my list once, and fresh groceries arrive on time every month. No more last-minute store runs!",
        },
        {
            id: 3,
            name: "Zayan Rahman",
            handle: "@zayanRahman",
            image: "https://images.unsplash.com/photo-1600486913747-55e5470d6f40?w=150&h=150&fit=crop",
            text: "Odio massa non tellus hendrerit mattis integer urna euismod. Tellus lorem mattis vitae viverra. Turtor eget proin quis donec lobortis laoreet. Vulputate nulla quam.",
        },
        {
            id: 4,
            name: "Taha Ahmed",
            handle: "@TahaAhmed",
            image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop",
            text: "The delivery is always on schedule and the products are super fresh. I love the flexibility to skip or adjust my order whenever I need.",
        },
        {
            id: 5,
            name: "Abir Rahman",
            handle: "@AbirRahman",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
            text: "As someone who cooks daily, freshness matter most. My fruits always arrive crisp, and I recommend this service!",
        },
    ];

    return (
        <div className=" bg-gray-50 py-16 px-4 overflow-hidden">
            <div className="">
                {/* Header */}


                <HeadingSection
                    labal={`Testimonials`}
                    title={`What Our Customers Say`}
                    text={`Trusted by families across Saudi Arabia — here’s how we make grocery shopping simpler.`}
                />

                {/* Slider Container */}
                <div className="relative mt-10">
                    {/* Custom Navigation Buttons */}
                    <button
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
                    </button>

                    {/* Swiper Slider */}
                    <Swiper
                        modules={[Autoplay, Navigation, Pagination, EffectCoverflow]}
                        effect="coverflow"
                        grabCursor={true}
                        centeredSlides={true}
                        slidesPerView={3}
                        loop={true}
                        autoplay={{
                            delay: 3500,
                            disableOnInteraction: false,
                        }}
                        coverflowEffect={{
                            rotate: 0,
                            stretch: 0,
                            depth: 100,
                            modifier: 2.5,
                            slideShadows: false,
                        }}
                        pagination={{
                            clickable: true,
                            bulletActiveClass: '!bg-purple-600 !w-8',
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
                            320: { slidesPerView: 1 },
                            640: { slidesPerView: 1.5 },
                            1024: { slidesPerView: 3 },
                        }}
                        className="pb-16 px-4"
                    >
                        {testimonials.map((testimonial) => (
                            <SwiperSlide key={testimonial.id} className="!flex !justify-center">
                                <div className="bg-white rounded-3xl p-8 shadow-lg w-full max-w-lg mx-auto h-full">
                                    {/* Avatar */}
                                    <div className="flex justify-center mb-6">
                                        <img
                                            src={testimonial.image}
                                            alt={testimonial.name}
                                            className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md"
                                        />
                                    </div>

                                    {/* Name */}
                                    <h3 className="text-xl font-bold text-gray-900 text-center mb-1">
                                        {testimonial.name}
                                    </h3>
                                    <p className="text-sm text-gray-500 text-center mb-6">
                                        {testimonial.handle}
                                    </p>

                                    {/* Testimonial Text */}
                                    <p className="text-gray-600 text-center leading-relaxed">
                                        {testimonial.text}
                                    </p>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>

            {/* Custom CSS for pagination dots */}
            <style jsx>{`
                .swiper-pagination-bullet {
                    width: 8px !important;
                    height: 8px !important;
                    transition: all 0.3s ease !important;
                }
                .swiper-pagination-bullet-active {
                    width: 32px !important;
                    border-radius: 4px !important;
                }
            `}</style>
        </div>
    );
}