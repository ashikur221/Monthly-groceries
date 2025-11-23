import React from 'react';
import HeadingSection from '../common/HeadingSection';
import { Linkedin, Twitter, Globe, Facebook } from 'lucide-react';
import { ImageProvider } from '@/lib/ImageProvider';


const ProfileCard = () => {
    return (
        <div className="group relative rounded-3xl p-6 bg-white border border-gray-200 hover:bg-gradient-to-br hover:from-purple-200 hover:via-pink-100 hover:to-blue-100 hover:border-purple-300 hover:border-2 transition-all duration-300">
            {/* Profile Image */}
            <div className="flex justify-center mb-4">
                <div className="overflow-hidden">
                    <img
                        src={ImageProvider.team}
                        alt="Profile"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>

            {/* Social Icons Overlay (shown on hover) */}
            <div className="absolute top-1/2 py-10  left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/30 backdrop-blur-sm rounded-2xl px-6  flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">
                    <Linkedin size={20} />
                </a>
                <a href="#" className="text-gray-700 hover:text-blue-400 transition-colors">
                    <Twitter size={20} />
                </a>
                <a href="#" className="text-gray-700 hover:text-purple-600 transition-colors">
                    <Globe size={20} />
                </a>
                <a href="#" className="text-gray-700 hover:text-blue-700 transition-colors">
                    <Facebook size={20} />
                </a>
            </div>

            {/* Name and Title */}
            <div className="text-center mt-8">
                <h3 className="text-xl font-semibold text-gray-900">Ariana Collins</h3>
                <p className="text-sm text-gray-500 uppercase tracking-wide mt-1">Creative Director</p>
            </div>
        </div>
    );
};

const Experties = () => {
    return (
        <div>
            <HeadingSection
                labal={'Our Team Experties'}
                title={'The People Who Keep Freshness Flowing'}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ">
                <ProfileCard />
                <ProfileCard />
                <ProfileCard />
                <ProfileCard />
            </div>
        </div>
    );
};

export default Experties;