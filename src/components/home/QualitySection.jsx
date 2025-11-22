import { ImageProvider } from '@/lib/ImageProvider';
import React from 'react';
import HeadingSection from '../common/HeadingSection';

const QualitySection = () => {
    return (
        <div>
            <section className="container mx-auto p-10 lg:p-20 bg-[#F3F3F3] rounded-2xl">
                <div className="grid gap-20 justify-center items-center lg:grid-cols-3">
                    <img src={ImageProvider.quality2} alt="" />
                    <div className="">
                        <HeadingSection
                            labal={`Shopping Works  `}
                            title={`How Shopping Works`}
                            text={`Your grocery shopping made simple — just follow these easy steps.`}
                        />
                    </div>
                    <img src={ImageProvider.quality1} alt="" />
                </div>
            </section>
        </div>
    );
};

export default QualitySection;