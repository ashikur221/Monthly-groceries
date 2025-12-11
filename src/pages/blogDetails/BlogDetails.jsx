import { Title20, Title48 } from '@/components/common/Titlte';
import { ImageProvider } from '@/lib/ImageProvider';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { ArrowRight, Calendar, Clock, HomeIcon, Search, User } from 'lucide-react';
import React, { useEffect, useRef } from 'react'
import { FaDribbble, FaFacebook, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { Link, ScrollRestoration } from 'react-router-dom';

const BlogDetails = () => {

  const BlogRef = useRef(null);
  const CategoryRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.fromTo(
      BlogRef.current,
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
    );
    gsap.fromTo(
      CategoryRef.current,
      { opacity: 0, x: -50 },
      { opacity: 1, x: 0, duration: 1, ease: "power2.out" }
    );

  }, []);

  return (
    <div className="section-padding-x flex flex-col gap-5 lg:gap-[120px]">
      <ScrollRestoration />
      <div className="">
        <div className='flex items-center text-sm lg:text-base gap-2 p-5 rounded-2xl bg-[#F0F1F1] '>
          <HomeIcon />
          |
          <p className="font-bold">Blog Details</p>
          |
          <p className="font-bold">Why Grocery Subscriptions Are the Future of Shopping</p>

        </div>
      </div>
      <div className='grid gap-10 lg:gap-20 lg:grid-cols-3'>
        <div ref={CategoryRef} className="space-y-8 order-2 lg:order-1">
          <div className="flex flex-col-reverse lg:flex-col gap-8">
            <div className="space-y-8">
              <div className="bg-[#F0F1F1] flex items-center p-5 rounded-2xl gap-2">
                <Search />
                <input type="text" placeholder='Enter Keyword' className='w-full bg-[#F0F1F1] outline-none' />
              </div>

              <div className="">
                <p className="lg:text-2xl font-semibold">Categories</p>
                <div className="border-1 my-1"></div>
                <ul className="flex flex-col gap-3 mt-4 text-base  text-gray-600 list-disc list-inside ">
                  <li className="cursor-pointer hover:text-purple-600 transition-colors">Grocery Tips (12)</li>
                  <li className="cursor-pointer hover:text-purple-600 transition-colors">Healthy Eating (12)</li>
                  <li className="cursor-pointer hover:text-purple-600 transition-colors">Recipes (12)</li>
                  <li className="cursor-pointer hover:text-purple-600 transition-colors">Sustainability (12)</li>
                  <li className="cursor-pointer hover:text-purple-600 transition-colors">Product Reviews (12)</li>
                  <li className="cursor-pointer hover:text-purple-600 transition-colors">Grocery Tips (12)</li>
                  <li className="cursor-pointer hover:text-purple-600 transition-colors">Healthy Eating (12)</li>
                  <li className="cursor-pointer hover:text-purple-600 transition-colors">Recipes (12)</li>
                  <li className="cursor-pointer hover:text-purple-600 transition-colors">Sustainability (12)</li>
                  <li className="cursor-pointer hover:text-purple-600 transition-colors">Product Reviews (12)</li>
                </ul>
              </div>

            </div>
            <div className="">
              <p className="lg:text-2xl font-semibold">Recent Posts</p>
              <div className="border-1 my-1"></div>
              <div className="space-y-5 py-4">
                <div
                  className="w-full dark:border-slate-700 border-gray-300 rounded-md flex flex-col md:flex-row items-center gap-4 md:gap-[10px]">
                  <img alt="product/image" src={ImageProvider.recent1} className="w-[120px]" />

                  <div className="pb-4 md:pb-0">
                    <div className="flex">
                      <Calendar className="w-4 h-4 mr-2 text-gray-500" />
                      <p className="text-sm text-gray-500">Oct 15, 2025</p>
                    </div>
                    <h3 className="text-[1.1rem] dark:text-[#abc2d3] font-medium line-clamp-2">
                      Fresh Starts: How to Eat Seasonal Every Month
                    </h3>
                  </div>
                </div>

                <div
                  className="w-full dark:border-slate-700 border-gray-300 rounded-md flex flex-col md:flex-row items-center gap-4 md:gap-[10px]">
                  <img alt="product/image" src={ImageProvider.recent2} className="w-[120px]" />

                  <div className="pb-4 md:pb-0">
                    <div className="flex">
                      <Calendar className="w-4 h-4 mr-2 text-gray-500" />
                      <p className="text-sm text-gray-500">Oct 15, 2025</p>
                    </div>
                    <h3 className="text-[1.1rem] dark:text-[#abc2d3] font-medium line-clamp-2">
                      The Hidden Benefits of Buying Local Produce
                    </h3>
                  </div>
                </div>

                <div
                  className="w-full dark:border-slate-700 border-gray-300 rounded-md flex flex-col md:flex-row items-center gap-4 md:gap-[10px]">
                  <img alt="product/image" src={ImageProvider.recent3} className="w-[120px]" />

                  <div className="pb-4 md:pb-0">
                    <div className="flex">
                      <Calendar className="w-4 h-4 mr-2 text-gray-500" />
                      <p className="text-sm text-gray-500">Oct 15, 2025</p>
                    </div>
                    <h3 className="text-[1.1rem] dark:text-[#abc2d3] font-medium line-clamp-2">
                      Zero-Waste Kitchen Tips That Actually Work
                    </h3>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        <div ref={BlogRef} className="lg:col-span-2 order-1 lg:order-2">
          <div className="">
            {/* Blog Cards Grid */}
            <div className="grid grid-cols-1  gap-6">
              <div className="space-y-8">
                <img src={ImageProvider.blogDetails} alt="" />
                <div className="space-y-6">
                  <Title48 className="">
                    Why Grocery Subscriptions Are the Future of Shopping
                  </Title48>
                  <p className="">
                    Learn how to store your groceries the smart way — save money and reduce waste.
                  </p>
                  <div className="flex items-center lg:gap-14 text-sm lg:text-2xl mb-3">
                    <div className="flex items-center gap-1">
                      <User className="" />
                      <span>By: Sarah Rahman</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="" />
                      <span>Oct 25, 2025</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="" />
                      <span>5 min read</span>
                    </div>
                  </div>

                  <div className="space-y-6 mt-5">
                    <p className="">
                      Lorem ipsum dolor sit amet consectetur. Amet quis est urna in elementum. Morbi cras arcu ipsum fusce nunc orci eu et at. Ornare natoque euismod dictum non vel purus quam dignissim a. Lacus tincidunt a tristique quisque felis vestibulum sagittis. Sagittis aliquam nisi etiam adipiscing varius. Tincidunt velit nibh elit sit magnis integer neque suspendisse lorem. Libero magnis elit augue vitae magnis. In ac quam sit aliquam etiam vulputate mi lacus. Amet eu ac sit pulvinar arcu quis lacus molestie. Aliquam magna eu felis in neque orci elementum duis blandit. Facilisis phasellus scelerisque eu hendrerit consequat ultrices massa amet integer. Scelerisque at netus sed nulla in. Proin neque amet sem id in tortor massa urna id. In tincidunt dictum leo eget. Vestibulum vitae id sed facilisi vel. Tristique ac suspendisse fusce posuere fermentum potenti. Risus ipsum sit in gravida quis.
                    </p>

                    <p className="">
                      Lorem ipsum dolor sit amet consectetur. Amet quis est urna in elementum. Morbi cras arcu ipsum fusce nunc orci eu et at. Ornare natoque euismod dictum non vel purus quam dignissim a. Lacus tincidunt a tristique quisque felis vestibulum sagittis. Sagittis aliquam nisi etiam adipiscing varius. Tincidunt velit nibh elit sit magnis integer neque suspendisse lorem. Libero magnis elit augue vitae magnis. In ac quam sit aliquam etiam vulputate mi lacus. Amet eu ac sit pulvinar arcu quis lacus molestie. Aliquam magna eu felis in neque orci elementum duis blandit. Facilisis phasellus scelerisque eu hendrerit consequat ultrices massa amet integer. Scelerisque at netus sed nulla in. Proin neque amet sem id in tortor massa urna id. In tincidunt dictum leo eget. Vestibulum vitae id sed facilisi vel. Tristique ac suspendisse fusce posuere fermentum potenti. Risus ipsum sit in gravida quis.
                    </p>

                    <p className="">
                      Lorem ipsum dolor sit amet consectetur. Amet quis est urna in elementum. Morbi cras arcu ipsum fusce nunc orci eu et at. Ornare natoque euismod dictum non vel purus quam dignissim a. Lacus tincidunt a tristique quisque felis vestibulum sagittis. Sagittis aliquam nisi etiam adipiscing varius. Tincidunt velit nibh elit sit magnis integer neque suspendisse lorem. Libero magnis elit augue vitae magnis. In ac quam sit aliquam etiam vulputate mi lacus. Amet eu ac sit pulvinar arcu quis lacus molestie. Aliquam magna eu felis in neque orci elementum duis blandit. Facilisis phasellus scelerisque eu hendrerit consequat ultrices massa amet integer. Scelerisque at netus sed nulla in. Proin neque amet sem id in tortor massa urna id. In tincidunt dictum leo eget. Vestibulum vitae id sed facilisi vel. Tristique ac suspendisse fusce posuere fermentum potenti. Risus ipsum sit in gravida quis.
                    </p>

                    <p className="">
                      Lorem ipsum dolor sit amet consectetur. Amet quis est urna in elementum. Morbi cras arcu ipsum fusce nunc orci eu et at. Ornare natoque euismod dictum non vel purus quam dignissim a. Lacus tincidunt a tristique quisque felis vestibulum sagittis. Sagittis aliquam nisi etiam adipiscing varius. Tincidunt velit nibh elit sit magnis integer neque suspendisse lorem. Libero magnis elit augue vitae magnis. In ac quam sit aliquam etiam vulputate mi lacus. Amet eu ac sit pulvinar arcu quis lacus molestie. Aliquam magna eu felis in neque orci elementum duis blandit. Facilisis phasellus scelerisque eu hendrerit consequat ultrices massa amet integer. Scelerisque at netus sed nulla in. Proin neque amet sem id in tortor massa urna id. In tincidunt dictum leo eget. Vestibulum vitae id sed facilisi vel. Tristique ac suspendisse fusce posuere fermentum potenti. Risus ipsum sit in gravida quis.
                    </p>

                    <p className="">
                      Lorem ipsum dolor sit amet consectetur. Amet quis est urna in elementum. Morbi cras arcu ipsum fusce nunc orci eu et at. Ornare natoque euismod dictum non vel purus quam dignissim a. Lacus tincidunt a tristique quisque felis vestibulum sagittis. Sagittis aliquam nisi etiam adipiscing varius. Tincidunt velit nibh elit sit magnis integer neque suspendisse lorem. Libero magnis elit augue vitae magnis. In ac quam sit aliquam etiam vulputate mi lacus. Amet eu ac sit pulvinar arcu quis lacus molestie. Aliquam magna eu felis in neque orci elementum duis blandit. Facilisis phasellus scelerisque eu hendrerit consequat ultrices massa amet integer. Scelerisque at netus sed nulla in. Proin neque amet sem id in tortor massa urna id. In tincidunt dictum leo eget. Vestibulum vitae id sed facilisi vel. Tristique ac suspendisse fusce posuere fermentum potenti. Risus ipsum sit in gravida quis.
                    </p>

                    <p className="">
                      Lorem ipsum dolor sit amet consectetur. Amet quis est urna in elementum. Morbi cras arcu ipsum fusce nunc orci eu et at. Ornare natoque euismod dictum non vel purus quam dignissim a. Lacus tincidunt a tristique quisque felis vestibulum sagittis. Sagittis aliquam nisi etiam adipiscing varius. Tincidunt velit nibh elit sit magnis integer neque suspendisse lorem. Libero magnis elit augue vitae magnis. In ac quam sit aliquam etiam vulputate mi lacus. Amet eu ac sit pulvinar arcu quis lacus molestie. Aliquam magna eu felis in neque orci elementum duis blandit. Facilisis phasellus scelerisque eu hendrerit consequat ultrices massa amet integer. Scelerisque at netus sed nulla in. Proin neque amet sem id in tortor massa urna id. In tincidunt dictum leo eget. Vestibulum vitae id sed facilisi vel. Tristique ac suspendisse fusce posuere fermentum potenti. Risus ipsum sit in gravida quis.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center border-t border-b border-gray-200 py-6">
                <p className='lg:text-3xl font-semibold'>Share this article:</p>
                <div className="flex items-center gap-4">
                  <FaFacebook className='text-3xl text-purple-500' />
                  <FaXTwitter className='text-3xl text-purple-500' />
                  <FaLinkedin className='text-3xl text-purple-500' />
                  <FaDribbble className='text-3xl text-purple-500' />
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default BlogDetails