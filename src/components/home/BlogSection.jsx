import React from 'react';
import LeafText from '../common/LeafText';
import { Title18, Title48 } from '../common/Titlte';
import { Calendar, User, ArrowRight } from 'lucide-react';
import PrimaryButton from '../common/PrimaryButton';
import { Link } from 'react-router-dom';

const BlogSection = () => {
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
        <div className='container mx-auto px-4'>
            <div className="flex flex-col lg:flex-row  justify-between items-start lg:items-center">
                <div className="flex flex-col items-center lg:items-start text-center lg:text-start gap-3">
                    <LeafText text={'Lastest Blogs'} />
                    <div className=" flex flex-col  gap-6">
                        <Title48>{"Fresh Reads for Smarter Shopping"}</Title48>
                        <Title18>
                            Tips, recipes, and grocery insights to make every basket count.
                        </Title18>
                    </div>
                </div>
                <div className="">
                   <PrimaryButton path={`/blog`} name={`Discover More`} />
                </div>
            </div>


            <div className="mt-12">
                <div className="">
                    {/* Blog Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {blogPosts.map((post) => (
                            <div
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
                                    <Link

                                        to={`/blog/1`}
                                        className="inline-flex items-center gap-2 text-purple-600 font-semibold text-sm hover:gap-3 transition-all"
                                    >
                                        Read More
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlogSection;