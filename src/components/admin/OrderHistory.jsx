import React, { useState } from 'react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { ImageProvider } from '@/lib/ImageProvider';


const OrderHistoryCard = () => {
    return (
        <div className="border rounded-2xl shadow-lg p-5">
            <div className="flex flex-col lg:flex-row justify-between">
                <div className="flex items-center gap-5">
                    <p className='font-semibold'>#ORD-23451</p>
                    <p className="text-gray-500">12 Oct 2025</p>
                    <button className="font-medium py-2  transition-colors duration-200 px-4 border rounded-full text-[#FF9D42] bg-[#FF9B001A]">
                        Accepted
                    </button>
                </div>
                <div className="">
                    <button className="font-medium py-3  transition-colors duration-200 px-4 border rounded-2xl text-white bg-[#A342BE]">
                        Reorder All
                    </button>
                </div>
            </div>

            <div className="my-5 space-y-5">
                <div className="w-full border-b pb-3 dark:border-slate-700 border-gray-300  flex items-center justify-between">
                    <div className="flex flex-col md:flex-row md:items-center md:gap-[10px]">
                        <img alt="product/image" src={ImageProvider.tomato} className="w-[120px]" />

                        <div className="pb-1 md:pb-0">
                            <h3 className="text-lg lg:text-2xl dark:text-[#abc2d3] font-medium line-clamp-2">
                                Tomato 1kg
                            </h3>
                            <p className='text-gray-500'>
                                Fresh organic tomatoes
                            </p>
                        </div>
                    </div>
                    <div className="">
                        <button className="font-medium py-3 transition-colors duration-200 px-4 border rounded-2xl text-[#A342BE] bg-white">
                            Reorder All
                        </button>
                    </div>
                </div>

                <div className="w-full border-b pb-3 dark:border-slate-700 border-gray-300  flex items-center justify-between">
                    <div className="flex flex-col md:flex-row md:items-center md:gap-[10px]">
                        <img alt="product/image" src={ImageProvider.tomato} className="w-[120px]" />

                        <div className="pb-1 md:pb-0">
                            <h3 className="text-lg lg:text-2xl dark:text-[#abc2d3] font-medium line-clamp-2">
                                Tomato 1kg
                            </h3>
                            <p className='text-gray-500'>
                                Fresh organic tomatoes
                            </p>
                        </div>
                    </div>
                    <div className="">
                        <button className="font-medium py-3 transition-colors duration-200 px-4 border rounded-2xl text-[#A342BE] bg-white">
                            Reorder All
                        </button>
                    </div>
                </div>


                <div className="w-full border-b pb-3 dark:border-slate-700 border-gray-300  flex items-center justify-between">
                    <div className="flex flex-col md:flex-row md:items-center md:gap-[10px]">
                        <img alt="product/image" src={ImageProvider.tomato} className="w-[120px]" />

                        <div className="pb-1 md:pb-0">
                            <h3 className="text-lg lg:text-2xl dark:text-[#abc2d3] font-medium line-clamp-2">
                                Tomato 1kg
                            </h3>
                            <p className='text-gray-500'>
                                Fresh organic tomatoes
                            </p>
                        </div>
                    </div>
                    <div className="">
                        <button className="font-medium py-3 transition-colors duration-200 px-4 border rounded-2xl text-[#A342BE] bg-white">
                            Reorder All
                        </button>
                    </div>
                </div>

            </div>
        </div>
    )
}


const OrderHistory = () => {
    const [status, setStatus] = useState("");

    const handleStatusChange = (value) => {
        setStatus(value);

        // 🔥 API request ready
        // fetchOrders(value);
        console.log("Selected status:", value);
    };
    return (
        <div>
            <div className="flex flex-col lg:flex-row justify-between items-center mb-8 gap-4">
                <div className="">
                    <p className="lg:text-2xl font-bold">Previous Month Orders</p>
                    <div className="">Review your last month's orders and reorder products instantly.</div>
                </div>
                <div className="flex items-center gap-4">
                    <Select onValueChange={handleStatusChange} value={status}>
                        <SelectTrigger className="">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M13.3307 1.66797V5.0013M6.66406 1.66797V5.0013" stroke="#333741" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M10.8333 3.33203H9.16667C6.02397 3.33203 4.45262 3.33203 3.47631 4.30834C2.5 5.28466 2.5 6.856 2.5 9.9987V11.6654C2.5 14.808 2.5 16.3794 3.47631 17.3557C4.45262 18.332 6.02397 18.332 9.16667 18.332H10.8333C13.976 18.332 15.5474 18.332 16.5237 17.3557C17.5 16.3794 17.5 14.808 17.5 11.6654V9.9987C17.5 6.856 17.5 5.28466 16.5237 4.30834C15.5474 3.33203 13.976 3.33203 10.8333 3.33203Z" stroke="#333741" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M2.5 8.33203H17.5" stroke="#333741" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M9.99365 11.668H10.0011M9.99365 15.0013H10.0011M13.3232 11.668H13.3307M6.66406 11.668H6.67154M6.66406 15.0013H6.67154" stroke="#333741" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                            <SelectValue placeholder="Filter Orders" />
                        </SelectTrigger>

                        <SelectContent>
                            <SelectItem value="all">

                                Previous Month</SelectItem>
                            <SelectItem value="pending">12 Oct 2025</SelectItem>
                            <SelectItem value="shipped">04 Sep 2025</SelectItem>
                            <SelectItem value="delivered">24 Agu 2025</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="space-y-5">

                <OrderHistoryCard />
                <OrderHistoryCard />
                <OrderHistoryCard />
            </div>

        </div>
    );
};

export default OrderHistory;