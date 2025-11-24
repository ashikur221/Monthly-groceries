import React, { useState } from "react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { ImageProvider } from "@/lib/ImageProvider";

const OrderList = () => {
    return (
        <div className="border rounded-2xl shadow-lg">
            <div className="bg-[#A342BE] rounded-t-2xl p-5 grid grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="p-5">
                    <p className="text-white">Order ID</p>
                    <p className="xlg:text-2xl font-bold text-white">#SDGT1344D</p>
                </div>

                <div className="p-5 md:border-l md:border-r">
                    <p className="text-white">Total Payment</p>
                    <p className="xlg:text-2xl font-bold text-white">#SDGT1344D</p>
                </div>

                <div className="p-5 md:border-r">
                    <p className="text-white">Total Payment</p>
                    <p className="xlg:text-2xl font-bold text-white">#SDGT1344D</p>
                </div>

                <div className="p-5">
                    <p className="text-white">Total Payment</p>
                    <p className="xlg:text-2xl font-bold text-white">#SDGT1344D</p>
                </div>
            </div>
            <div className="p-5 space-y-5">

                <div className="w-full border-b pb-3 dark:border-slate-700 border-gray-300  flex flex-col md:flex-row md:items-center md:gap-[10px]">
                    <img alt="product/image" src={ImageProvider.recent1} className="w-[120px]" />

                    <div className="pb-1 md:pb-0">
                        <h3 className="text-lg lg:text-2xl dark:text-[#abc2d3] font-medium line-clamp-2">
                            Fresh Starts: How to Eat Seasonal Every Month
                        </h3>
                        <p>
                            <span className="font-semibold">Category:</span> Fruits | 2 kg | 1 Qty
                        </p>
                    </div>
                </div>

                <div className="w-full border-b pb-3 dark:border-slate-700 border-gray-300  flex flex-col md:flex-row md:items-center md:gap-[10px]">
                    <img alt="product/image" src={ImageProvider.recent1} className="w-[120px]" />

                    <div className="pb-1 md:pb-0">
                        <h3 className="text-lg lg:text-2xl dark:text-[#abc2d3] font-medium line-clamp-2">
                            Fresh Starts: How to Eat Seasonal Every Month
                        </h3>
                        <p>
                            <span className="font-semibold">Category:</span> Fruits | 2 kg | 1 Qty
                        </p>
                    </div>
                </div>

                <div className="w-full border-b pb-3 dark:border-slate-700 border-gray-300  flex flex-col md:flex-row md:items-center md:gap-[10px]">
                    <img alt="product/image" src={ImageProvider.recent1} className="w-[120px]" />

                    <div className="pb-1 md:pb-0">
                        <h3 className="text-lg lg:text-2xl dark:text-[#abc2d3] font-medium line-clamp-2">
                            Fresh Starts: How to Eat Seasonal Every Month
                        </h3>
                        <p>
                            <span className="font-semibold">Category:</span> Fruits | 2 kg | 1 Qty
                        </p>
                    </div>
                </div>

                <div className="w-full border-b pb-3 dark:border-slate-700 border-gray-300  flex flex-col md:flex-row md:items-center md:gap-[10px]">
                    <img alt="product/image" src={ImageProvider.recent1} className="w-[120px]" />

                    <div className="pb-1 md:pb-0">
                        <h3 className="text-lg lg:text-2xl dark:text-[#abc2d3] font-medium line-clamp-2">
                            Fresh Starts: How to Eat Seasonal Every Month
                        </h3>
                        <p>
                            <span className="font-semibold">Category:</span> Fruits | 2 kg | 1 Qty
                        </p>
                    </div>
                </div>
            </div>

            <div className="p-5">
                <div className="flex items-center gap-4">
                    <button className="font-medium py-2  transition-colors duration-200 px-4 border rounded-full text-[#FF9D42] bg-[#FF9B001A]">
                        Accepted
                    </button>
                    <p className="">Your Order has been accepted</p>
                </div>

                <div className="flex flex-col lg:flex-row justify-between my-5 gap-5">
                    <div className="flex flex-col lg:flex-row items-center gap-4">
                        <button className="font-medium py-3  transition-colors duration-200 px-4 border rounded-2xl text-white bg-[#A342BE]">
                            Tracker Order
                        </button>

                        <button className="font-medium py-3  transition-colors duration-200 px-4 border rounded-2xl text-[#A342BE] bg-white">
                            Invoice
                        </button>
                    </div>

                    <button className="font-medium py-2  transition-colors duration-200 px-4 border rounded-2xl text-red-500 bg-red-500/10">
                        Cancel Order
                    </button>
                </div>
            </div>



        </div>
    )
}

const ClientOrder = () => {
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
                <p className="lg:text-2xl font-bold">Orders(2)</p>
                <div className="flex items-center gap-4">
                    <p className="font-semibold">Short by:</p>
                    <Select onValueChange={handleStatusChange} value={status}>
                        <SelectTrigger className="">
                            <SelectValue placeholder="Filter Orders" />
                        </SelectTrigger>

                        <SelectContent>
                            <SelectItem value="all">All </SelectItem>
                            <SelectItem value="pending">Newest First</SelectItem>
                            <SelectItem value="shipped">Oldest First</SelectItem>
                            <SelectItem value="delivered">High to Low Payment</SelectItem>
                            <SelectItem value="delivered">Low to High Payment</SelectItem>
                            <SelectItem value="delivered">Delivered Only</SelectItem>
                            <SelectItem value="delivered">Pending Only</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <div className="space-y-8">
                <OrderList />
                <OrderList />
            </div>
        </div>
    );
};

export default ClientOrder;
