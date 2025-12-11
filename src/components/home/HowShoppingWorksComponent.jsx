import React from 'react';
import { ShoppingCart, ListChecks, Calendar, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import HeadingSection from '../common/HeadingSection';
import ShoppingWorkMobile from './ShoppingWorkMobile';

export default function HowShoppingWorksComponent() {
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
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50 py-16 px-4">
            <div className="container mx-auto">
                {/* Header */}
                <div className="text-center mb-16">

                    <HeadingSection
                        labal={`Shopping Works  `}
                        title={`How Shopping Works`}
                        text={`Your grocery shopping made simple — just follow these easy steps.`}
                    />


                    <div className="flex items-center justify-center lg:justify-end gap-8 ">

                        <Link to="#" className="bg-primaryColor font-medium text-white py-3 px-6 rounded-full text-lg">
                            Learn How It Works
                        </Link>
                    </div>
                </div>

                {/* Steps Grid */}
                <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                    {/* Connecting Line - Desktop only */}
                    <div className="hidden lg:block absolute top-12 left-1/2 transform -translate-x-1/2 w-3/4 h-0.5 bg-purple-200 -z-10"></div>

                    {steps.map((step, index) => {
                        const IconComponent = step.icon;
                        return (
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
                        );
                    })}
                </div>

                <div className="md:hidden">
                    <ShoppingWorkMobile />
                </div>
            </div>
        </div>
    );
}