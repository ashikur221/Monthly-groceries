import { ImageProvider } from '@/lib/ImageProvider';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { ArrowRight, Calendar, HomeIcon, Search, User } from 'lucide-react';
import React, { useEffect, useRef } from 'react'
import { Link, ScrollRestoration } from 'react-router-dom';

const Blog = () => {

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


  const blogPosts = [
    {
      id: 1,
      image: ImageProvider.blog1,
      category: 'Grocery Tips',
      categoryColor: 'bg-orange-400',
      author: 'By Seiran Rahman',
      date: 'Oct 25, 2025',
      title: 'Why Grocery Subscriptions Are the Future of Shopping',
      description: 'From saving time to ensuring fresh deliveries — here\'s why smart households are switching to grocery subscriptions.',
      link: '#'
    },
    {
      id: 2,
      image: ImageProvider.blog2,
      category: 'Grocery Tips',
      categoryColor: 'bg-orange-400',
      author: 'By Nadia Karim',
      date: 'Oct 27, 2025',
      title: '5 Smart Ways to Save Money on Groceries Every Month',
      description: 'Learn how to plan your grocery list, shop smarter, and cut costs while compromising on freshness.',
      link: '#'
    },
    {
      id: 3,
      image: ImageProvider.blog3,
      category: 'Grocery Tips',
      categoryColor: 'bg-orange-400',
      author: 'By Laila Chowdhury',
      date: 'Oct 31, 2025',
      title: 'Healthy Grocery Essentials You Should Always Keep at Home',
      description: 'A complete list of must-have items that keep your kitchen stocked with nutritious and versatile ingredients.',
      link: '#'
    },
    {
      id: 1,
      image: ImageProvider.blog1,
      category: 'Grocery Tips',
      categoryColor: 'bg-orange-400',
      author: 'By Seiran Rahman',
      date: 'Oct 25, 2025',
      title: 'Why Grocery Subscriptions Are the Future of Shopping',
      description: 'From saving time to ensuring fresh deliveries — here\'s why smart households are switching to grocery subscriptions.',
      link: '#'
    },
    {
      id: 2,
      image: ImageProvider.blog2,
      category: 'Grocery Tips',
      categoryColor: 'bg-orange-400',
      author: 'By Nadia Karim',
      date: 'Oct 27, 2025',
      title: '5 Smart Ways to Save Money on Groceries Every Month',
      description: 'Learn how to plan your grocery list, shop smarter, and cut costs while compromising on freshness.',
      link: '#'
    },
    {
      id: 3,
      image: ImageProvider.blog3,
      category: 'Grocery Tips',
      categoryColor: 'bg-orange-400',
      author: 'By Laila Chowdhury',
      date: 'Oct 31, 2025',
      title: 'Healthy Grocery Essentials You Should Always Keep at Home',
      description: 'A complete list of must-have items that keep your kitchen stocked with nutritious and versatile ingredients.',
      link: '#'
    }
  ];

  return (
    <div className="section-padding-x flex flex-col gap-10 lg:gap-[120px]">
      <ScrollRestoration />
      <div className="">
        <div className='flex items-center gap-2 p-5 rounded-2xl bg-[#F0F1F1] '>
          <HomeIcon />
          |
          <p className="font-bold">Blog</p>
        </div>
      </div>
      <div className='grid gap-20 lg:grid-cols-3'>
        <div ref={CategoryRef} className="space-y-8 order-2 lg:order-1 flex flex-col-reverse lg:flex-col">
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
        <div ref={BlogRef} className="lg:col-span-2 order-1 lg:order-2">
          <div className="">
            {/* Blog Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2  gap-6">
              {blogPosts.map((post) => (
                <Link
                  to={`/blog/3`}
                  key={post.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group"
                >
                  {/* Image Container */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full  rounded-2xl  h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span
                        className={`${post.categoryColor} text-white text-xs font-semibold px-4 py-1.5 rounded-full`}
                      >
                        {post.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Meta Info */}
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{post.date}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-purple-600 transition-colors">
                      {post.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {post.description}
                    </p>

                    {/* Read More Link */}
                    <a
                      href={post.link}
                      className="inline-flex items-center gap-2 text-purple-600 font-semibold text-sm hover:gap-3 transition-all"
                    >
                      Read More
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Blog