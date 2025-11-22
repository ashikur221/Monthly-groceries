import { HomeIcon } from '@/components/common/CustomIcons'
import LeafText from '@/components/common/LeafText'
import { Title18, Title48 } from '@/components/common/Titlte'
import React from 'react'

const About = () => {
  return (
    <div className='flex flex-col gap-[120px] section-padding-x'>
      <div className='flex items-center gap-2 p-5 rounded-2xl bg-[#F0F1F1]'>
        <HomeIcon />
        |
        <p className="font-bold">About Us</p>
      </div>

      <div className="">
        <div className="grid lg:grid-cols-2 gap-20 justify-between">
          <div className="">
            <LeafText text={'Freshness'} />
            <div className=" flex flex-col  gap-6">
              <Title48>{"Journey Towards Freshness & Trust"}</Title48>
            </div>
          </div>
          <div className="space-y-6">
            <div className="flex -space-x-3 pr-3">
              <img src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200" alt="image" className="w-12 h-12 rounded-full border-2 border-white hover:-translate-y-1 transition z-1" />
              <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200" alt="image" className="w-12 h-12 rounded-full border-2 border-white hover:-translate-y-1 transition z-[2]" />
              <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&h=200&auto=format&fit=crop" alt="image" className="w-12 h-12 rounded-full border-2 border-white hover:-translate-y-1 transition z-[3]" />
              <img src="https://randomuser.me/api/portraits/men/75.jpg" alt="image" className="w-12 h-12 rounded-full border-2 border-white hover:-translate-y-1 transition z-[4]" />
            </div>
            <p className=" text-gray-500">
              We’re a modern grocery delivery brand committed to quality, freshness, and reliability. From daily essentials to premium produce, we make shopping simple, sustainable, and stress-free — delivered straight to your doorstep.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About