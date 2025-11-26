import HeadingSection from '@/components/common/HeadingSection';
import React, { useState } from 'react';

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null)
    const faqsData = [
        {
            question: '1.Can I change my delivery date?',
            answer: 'Yes! You can modify your delivery date up to 24 hours before your scheduled delivery time. Simply go to your order details and select a new date that works for you.'
        },
        {
            question: '2. Is there a minimum order?',
            answer: 'Easily adjust styles, structure, and behavior to match your project needs.'
        },
        {
            question: ' 3. How do I track my order?',
            answer: 'Every component are responsive by default — no extra CSS required.'
        },
        {
            question: '4. Do you deliver to my area?',
            answer: 'Built using Tailwind utility classes — no extra CSS or frameworks required.'
        },
        {
            question: `5.What if I'm not satisfied with a product?`,
            answer: 'All components come ready with light and dark theme support out of the box.'
        }
    ]
    return (
        <div>
            <div className='flex flex-col items-center text-center text-slate-800 px-3'>
                <HeadingSection
                    labal={"FAQ"}
                    title={"Frequently Asked Questions"}
                    text={"Everything you need to know about our service"}
                />
                <div className='max-w-xl w-full mt-6 flex flex-col gap-4 items-start text-left'>
                    {faqsData.map((faq, index) => (
                        <div key={index} className='flex flex-col items-start w-full'>
                            <div className='flex items-center justify-between w-full cursor-pointer bg-slate-50 border border-slate-200 p-4 rounded' onClick={() => setOpenIndex(openIndex === index ? null : index)}>
                                <h2 className='lg:text-xl font-bold'>{faq.question}</h2>
                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${openIndex === index ? "rotate-180" : ""} transition-all duration-500 ease-in-out`}>
                                    <path d="m4.5 7.2 3.793 3.793a1 1 0 0 0 1.414 0L13.5 7.2" stroke="#1D293D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <p className={`text-sm text-slate-500 px-4 transition-all duration-500 ease-in-out ${openIndex === index ? "opacity-100 max-h-[300px] translate-y-0 pt-4" : "opacity-0 max-h-0 -translate-y-2"}`} >
                                {faq.answer}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FAQ;