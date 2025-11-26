import { ImageProvider } from '@/lib/ImageProvider';
import React from 'react';
import { Link } from 'react-router-dom';

const ReadyBanner = () => {
    return (
        <div className='relative py-6 md:py-8 lg:py-20'>
            {/* Background Image with responsive sizing */}
            <div className="relative w-full h-48 sm:h-64 md:h-80 lg:h-96">
                <img
                    src={ImageProvider.ready}
                    className='w-10/12 mx-auto rounded-2xl h-full object-cover'
                    alt="Ready to get started banner"
                />
            </div>

            {/* Content Overlay */}
            <div className="text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center w-11/12 max-w-4xl px-4">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">
                    Ready to Get Started?
                </h2>
                <p className="mb-4 sm:mb-5 md:mb-6 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto">
                    Join thousands of happy customers who trust us for their daily grocery needs — fresh, fast, and affordable.
                </p>
                <Link to={`/products`} className="bg-white mt-3 text-primaryColor px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 rounded-xl md:rounded-2xl font-semibold hover:bg-gray-100 transition duration-300 ease-in-out text-sm sm:text-base">
                    Start Shopping Now
                </Link>
            </div>
        </div>
    );
};

export default ReadyBanner;