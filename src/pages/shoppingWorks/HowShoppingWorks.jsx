import ReadyBanner from '@/components/about/ReadyBanner'
import HeadingSection from '@/components/common/HeadingSection'
import LeafText from '@/components/common/LeafText'
import { Title48 } from '@/components/common/Titlte'
import HowShoppingWorksComponent from '@/components/home/HowShoppingWorksComponent'
import { HomeIcon, User } from 'lucide-react'
import React, { useEffect, useRef } from 'react'
import { ScrollRestoration } from 'react-router-dom'
import FAQ from './FAQ'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'

const HowShoppingWorks = () => {
  const BreadRef = useRef(null);
  const CustomerRef = useRef(null);
  const WorkRef = useRef(null);
  const ReadyRef = useRef(null);
  const FAQRef = useRef(null);



  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.fromTo(
      BreadRef.current,
      { opacity: 0, x: -50 },
      {
        opacity: 1, x: 0, duration: 1, ease: "power2.out",
      }
    );

    gsap.fromTo(
      CustomerRef.current,
      { opacity: 0, y: 150 },
      {
        opacity: 1, y: 0, duration: 1, ease: "power2.out",
        scrollTrigger: {
          trigger: CustomerRef.current,
          start: "top 60%",
          // markers: true
        }
      }
    );

    gsap.fromTo(
      WorkRef.current,
      { opacity: 0, y: 150 },
      {
        opacity: 1, y: 0, duration: 1, ease: "power2.out",
        scrollTrigger: {
          trigger: WorkRef.current,
          start: "top 60%",
          // markers: true,
        }
      });

    gsap.fromTo(
      ReadyRef.current,
      { opacity: 0, y: -150 },
      {
        opacity: 1, y: 0, duration: 1, ease: "power2.out",
        scrollTrigger: {
          trigger: ReadyRef.current,
          start: "top 50%",
          // markers: true
        }
      }
    );

    gsap.fromTo(
      FAQRef.current,
      { opacity: 0, y: 150 },
      {
        opacity: 1, y: 0, duration: 1, ease: "power2.out",
        scrollTrigger: {
          trigger: FAQRef.current,
          start: "top 50%",
          // markers: true
        }
      }
    );
  }, [])

  const blogPosts = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=600&fit=crop',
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
      image: 'https://images.unsplash.com/photo-1592921870789-04563d55041c?w=800&h=600&fit=crop',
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
      image: 'https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?w=800&h=600&fit=crop',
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
    <div className='flex flex-col gap-10 lg:gap-[120px]'>
      <ScrollRestoration />
      <div ref={BreadRef} className="section-padding-x">
        <div className='flex items-center gap-2 p-5 rounded-2xl bg-[#F0F1F1] '>
          <HomeIcon />
          |
          <p className="font-bold">How Shopping Works</p>
        </div>
      </div>

      <div ref={CustomerRef}>
        <div className="section-padding-x mb-5">
          <HeadingSection
            labal={"Customers love"}
            title={"Why Customers Love Us"}
            text={"Experience the difference with every order"}
          />
        </div>

        <div className=" section-padding-x">
          <div className="">
            {/* Blog Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogPosts.map((post) => (
                <div
                  key={post.id}
                  className="bg-white rounded-2xl overflow-hidden   transition-shadow group"
                >
                  {/* Image Container */}
                  <div className="relative h-[350px] overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full  rounded-2xl  h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />

                  </div>

                  {/* Content */}
                  <div className="p-6">


                    {/* Title */}
                    <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-purple-600 transition-colors">
                      {post.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {post.description}
                    </p>


                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div ref={WorkRef}>
        <HowShoppingWorksComponent />
      </div>

      <div ref={ReadyRef}>
        <ReadyBanner />
      </div>
      <div ref={FAQRef}>
        <FAQ />
      </div>

    </div>
  )
}

export default HowShoppingWorks