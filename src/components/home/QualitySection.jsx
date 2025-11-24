import { ImageProvider } from '@/lib/ImageProvider';
import React, { useEffect, useRef } from 'react';
import HeadingSection from '../common/HeadingSection';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';

const QualitySection = () => {

    const FirstRef = useRef(null);
    const SecondRef = useRef(null);
    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        gsap.fromTo(
            FirstRef.current,
            { opacity: 0, x: -50 },
            {
                opacity: 1, x: 0, duration: 1, ease: "power2.out",
                scrollTrigger: {
                    trigger: FirstRef.current,
                    start: "top 60%",
                    // markers: true,
                },
            }
        );

        gsap.fromTo(
            SecondRef.current,
            { opacity: 0, x: 50 },
            {
                opacity: 1, x: 0, duration: 1, ease: "power2.out",
                scrollTrigger: {
                    trigger: SecondRef.current,
                    start: "top 60%",
                    // markers: true,
                },
            }
        );

    })

    return (
        <div>
            <section className="container mx-auto p-10 lg:p-20 bg-[#F3F3F3] rounded-2xl">
                <div className="grid gap-20 justify-center items-center lg:grid-cols-3">
                    <img ref={FirstRef} src={ImageProvider.quality2} alt="" />
                    <div className="">
                        <HeadingSection
                            labal={`Monthly  Offer`}
                            title={`Best Quality,  Healthy and Fresh Grocery`}
                            text={`Subscribe & get your groceries delivered regularly`}
                        />
                    </div>
                    <img ref={SecondRef} src={ImageProvider.quality1} alt="" />
                </div>
            </section>
        </div>
    );
};

export default QualitySection;