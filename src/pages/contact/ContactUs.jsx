import { Title48 } from '@/components/common/Titlte'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import { HomeIcon, Search } from 'lucide-react'
import React, { useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { ScrollRestoration } from 'react-router-dom'

const ContactUs = () => {

  const TextRef = useRef(null);
  const FormRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.fromTo(
      TextRef.current,
      { opacity: 0, x: 50 },
      { opacity: 1, x: 0, duration: 1, ease: "power2.out" }
    );
    gsap.fromTo(
      FormRef.current,
      { opacity: 0, x: -50 },
      { opacity: 1, x: 0, duration: 1, ease: "power2.out" }
    );

  }, []);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()

  const onSubmit = (data) => console.log(data)

  return (
    <div className="section-padding-x flex flex-col gap-10 lg:gap-[120px]">
      <ScrollRestoration />
      <div className="">
        <div className='flex items-center gap-2 p-5 rounded-2xl bg-[#F0F1F1] '>
          <HomeIcon />
          |
          <p className="font-bold">Contact Us</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div ref={TextRef} className="space-y-8">
          <Title48>Contact Us</Title48>
          <p className="">
            Lorem ipsum dolor sit amet consectetur. Nunc ipsum tincidunt dictum donec dui in cursus risus. Nunc lacus egestas ipsum dictumst volutpat est sed diam tincidunt. Amet adipiscing molestie amet cum varius egestas sem tellus.
          </p>
          <div className="space-y-8 mt-5">
            <div className="flex items-center gap-2 ">
              <div className="w-16 h-16 bg-[#A342BE] flex justify-center items-center rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M2.66406 8L11.8814 13.2226C15.2795 15.148 16.7153 15.148 20.1134 13.2226L29.3307 8" stroke="white" stroke-width="2.04688" stroke-linejoin="round" />
                  <path d="M2.68509 17.9649C2.77225 22.0523 2.81584 24.0959 4.32401 25.6099C5.83217 27.1238 7.93117 27.1765 12.1292 27.2819C14.7165 27.347 17.2783 27.347 19.8657 27.2819C24.0637 27.1765 26.1626 27.1238 27.6709 25.6099C29.179 24.0959 29.2226 22.0523 29.3097 17.9649C29.3378 16.6506 29.3378 15.3442 29.3097 14.0299C29.2226 9.94254 29.179 7.89885 27.6709 6.38494C26.1626 4.87104 24.0637 4.8183 19.8657 4.71282C17.2783 4.64781 14.7165 4.64781 12.1292 4.71281C7.93117 4.81828 5.83217 4.87101 4.324 6.38493C2.81582 7.89884 2.77225 9.94253 2.68508 14.0299C2.65705 15.3442 2.65706 16.6506 2.68509 17.9649Z" stroke="white" stroke-width="2.04688" stroke-linejoin="round" />
                </svg>
              </div>
              <p className="">kejtamanna21@gmail.com</p>
            </div>

            <div className="flex items-center gap-2 ">
              <div className="w-16 h-16 bg-[#A342BE] flex justify-center items-center rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M12.211 7.61435L11.6741 6.40638C11.3231 5.61655 11.1476 5.22162 10.8851 4.91939C10.5561 4.54063 10.1273 4.26197 9.64757 4.11518C9.26478 3.99805 8.83261 3.99805 7.96828 3.99805C6.70388 3.99805 6.07168 3.99805 5.54097 4.2411C4.91582 4.52741 4.35125 5.14909 4.1263 5.79885C3.93534 6.35043 3.99005 6.91729 4.09944 8.05098C5.26388 20.1183 11.8798 26.7341 23.947 27.8987C25.0807 28.008 25.6477 28.0627 26.1991 27.8717C26.849 27.6468 27.4706 27.0823 27.757 26.4571C27.9999 25.9264 27.9999 25.2941 27.9999 24.0297C27.9999 23.1655 27.9999 22.7333 27.8829 22.3505C27.7361 21.8708 27.4574 21.442 27.0786 21.1129C26.7765 20.8505 26.3815 20.6749 25.5917 20.3239L24.3837 19.7871C23.5283 19.4069 23.1006 19.2168 22.6661 19.1755C22.2501 19.1359 21.8307 19.1943 21.4414 19.3459C21.0346 19.5043 20.6751 19.8039 19.9559 20.4032C19.2402 20.9996 18.8823 21.2979 18.445 21.4576C18.0573 21.5993 17.5447 21.6517 17.1365 21.5916C16.6758 21.5237 16.3231 21.3352 15.6177 20.9583C13.423 19.7853 12.2127 18.5751 11.0398 16.3804C10.6629 15.6749 10.4744 15.3223 10.4065 14.8616C10.3463 14.4533 10.3988 13.9408 10.5404 13.5531C10.7002 13.1158 10.9984 12.7579 11.5949 12.042C12.1942 11.323 12.4938 10.9634 12.6522 10.5566C12.8038 10.1673 12.8622 9.74791 12.8226 9.33202C12.7813 8.89741 12.5912 8.46973 12.211 7.61435Z" stroke="white" stroke-width="2.04688" stroke-linecap="round" />
                </svg>
              </div>
              <p className="">4074 Ebert summit suite 375 lake leonardchester</p>
            </div>

            <div className="flex items-center gap-2 ">
              <div className="w-16 h-16 bg-[#A342BE] flex justify-center items-center rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M20.6693 14.6667C20.6693 17.244 18.5799 19.3333 16.0026 19.3333C13.4253 19.3333 11.3359 17.244 11.3359 14.6667C11.3359 12.0893 13.4253 10 16.0026 10C18.5799 10 20.6693 12.0893 20.6693 14.6667Z" stroke="white" stroke-width="2.04688" />
                  <path d="M16 2.66602C22.4941 2.66602 28 8.04332 28 14.5671C28 21.1947 22.4044 25.8456 17.236 29.0083C16.8593 29.2209 16.4333 29.3327 16 29.3327C15.5667 29.3327 15.1407 29.2209 14.764 29.0083C9.6052 25.8148 4 21.2176 4 14.5671C4 8.04332 9.50592 2.66602 16 2.66602Z" stroke="white" stroke-width="2.04688" />
                </svg>
              </div>
              <p className="">4074 Ebert summit suite 375 lake leonardchester</p>
            </div>
          </div>
        </div>

        <form ref={FormRef} onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="">Name*</label>
            <div className="bg-[#F0F1F1] flex items-center p-5 rounded-2xl gap-2">
              <input {...register('name')} type="text" placeholder='Enter your name...' className='w-full bg-[#F0F1F1] outline-none' />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="">Email*</label>
            <div className="bg-[#F0F1F1] flex items-center p-5 rounded-2xl gap-2">
              <input {...register('email')} type="email" placeholder='Enter your email...' className='w-full bg-[#F0F1F1] outline-none' />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="">Phone Number*</label>
            <div className="bg-[#F0F1F1] flex items-center p-5 rounded-2xl gap-2">
              <input {...register('phone')} type="text" placeholder='Enter your Number' className='w-full bg-[#F0F1F1] outline-none' />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="">Massage*</label>
            <div className="bg-[#F0F1F1] flex items-center p-5 rounded-2xl gap-2">
              <input {...register('email')} type="email" placeholder='Enter your Massage...' className='w-full bg-[#F0F1F1] outline-none' />
            </div>
          </div>


        </form>
      </div>

    </div>
  )
}

export default ContactUs