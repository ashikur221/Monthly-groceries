
import React, { useState } from "react";

// react icons
import { MdOutlineDone } from "react-icons/md";
import { RxCross1 } from "react-icons/rx";
import HeadingSection from "../common/HeadingSection";
import { ShoppingCart, Package, Check } from 'lucide-react';
import PricingSectionMobile from "./PricingSectionMobile";

const PricingSection = () => {
    const [isMonthly, setIsMonthly] = useState(false)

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
        <section className="w-full rounded-xl p-[20px] min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50  py-16 px-4">
            <HeadingSection
                labal={`Subscriptions`}
                title={`Fresh Essentials, Delivered Automatically`}
                text={`Set your grocery routine once and we’ll handle the rest — fresh items delivered every week or month.`}
            />

            <div className="w-full flex-col sm:flex-row flex items-center justify-center mt-8 gap-[20px]">
                <p className="text-[1rem] font-[600] dark:text-slate-400 text-gray-800">Monthly Billing</p>
                <div
                    className={`${isMonthly ? " bg-[#3B9DF8]" : "bg-[#f0f0f0] dark:bg-slate-800"
                        } w-[57px] h-[30px] px-[0.150rem] py-[0.160rem] dark:border-slate-700 cursor-pointer border transition-colors duration-500 border-[#e5eaf2]  rounded-full relative`}
                    onClick={() => setIsMonthly(!isMonthly)}
                >
                    <div
                        className={`${isMonthly ? " translate-x-[27px]" : "translate-x-[0px] dark:bg-slate-200"
                            } w-[23px] h-[23px] pb-1 transition-all duration-500 rounded-full bg-[#fff]`}
                        style={{ boxShadow: "1px 2px 5px 2px rgb(0,0,0,0.1)" }}
                    ></div>
                </div>
                <p className="text-[1rem] font-[400] dark:text-slate-400 text-gray-800">Annual Billing</p>
            </div>

            {/*  pricing cards  */}
            <div className=" py-16 px-4 hidden md:block">
                <div className="max-w-7xl mx-auto">
                    {/* Plans Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                        {plans.map((plan) => {
                            const IconComponent = plan.icon;

                            return (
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
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Mobile pricing cards  */}
            <div className="md:hidden">
                <PricingSectionMobile />
            </div>
        </section>
    );
};

export default PricingSection;
