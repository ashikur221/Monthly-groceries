import React from 'react';
import { useForm } from 'react-hook-form';
import { User, Mail, Phone, Edit, Calendar } from 'lucide-react';
import { Checkbox } from 'antd';
import { FcGoogle } from "react-icons/fc";


const PaymentMethod = () => {

    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
            firstName: '',
            lastName: '',
            email: '',
            phoneNumber: '',
            gender: 'Male'
        }
    });

    const onSubmit = (data) => {
        console.log('Form Data:', data);
        // Handle form submission here
        alert('Changes Updated Successfully!');
    };

    return (
        <div>

            <div className="border shadow-lg rounded-2xl p-5 space-y-4 mb-5">
                <div className="bg-[#F5F5F6] p-4 rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <FcGoogle className="text-3xl text-[#4285F4]" />
                        <p className="text-sm text-gray-500">Google</p>
                    </div>
                    <div className="flex gap-4">
                    <p className="text-blue-500 underline">Link Account</p>
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 border p-8 rounded-2xl">
                <p className="lg:text-2xl font-semibold">Add New Credit/Debit Card</p>

                {/* Card Holder */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Card Holder Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                        <input
                            {...register('cardHolder', {
                                required: 'Card Holder is required',
                            })}
                            type="text"
                            placeholder="Enter Card Holder Name"
                            className="w-full pl-3  py-4 bg-gray-50 rounded-xl border-0 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                        />
                    </div>
                    {errors.cardHolder && (
                        <p className="text-red-500 text-xs mt-1">{errors.cardHolder.message}</p>
                    )}
                </div>


                {/* Card Number */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Card Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                        <input
                            {...register('cardNumber', {
                                required: 'Card Number is required',
                            })}
                            type="text"
                            placeholder="Enter Card Number"
                            className="w-full pl-3  py-4 bg-gray-50 rounded-xl border-0 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                        />
                    </div>
                    {errors.cardNumber && (
                        <p className="text-red-500 text-xs mt-1">{errors.cardNumber.message}</p>
                    )}
                </div>


                {/* Expiry date and CCV */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Expiry date */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Expiry date <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-600" />
                            <input
                                {...register('firstName', {
                                    required: 'Expiry date is required',
                                    minLength: { value: 2, message: 'Minimum 2 characters required' }
                                })}
                                type="text"
                                placeholder="Enter Expiry date"
                                className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-xl border-0 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                            />
                        </div>
                        {errors.firstName && (
                            <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>
                        )}
                    </div>

                    {/* CCV */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            CCV <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            {/* <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-600" /> */}
                            <input
                                {...register('ccv', {
                                    required: 'CCV is required',
                                    minLength: { value: 2, message: 'Minimum 2 characters required' }
                                })}
                                type="text"
                                placeholder="000"
                                className="w-full pl-3 pr-4 py-4 bg-gray-50 rounded-xl border-0 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                            />
                        </div>
                        {errors.ccv && (
                            <p className="text-red-500 text-xs mt-1">{errors.ccv.message}</p>
                        )}
                    </div>
                </div>


                <div className="flex gap-4 items-center">
                    <div className="">
                        <Checkbox />
                    </div>
                    <div className="">
                        <p className="block text-sm font-medium text-gray-700">
                            Save Card for future payments
                        </p>
                    </div>
                </div>




                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full bg-[#A342BE] hover:bg-purple-700 text-white font-medium py-4 rounded-xl transition-colors duration-200 shadow-lg shadow-purple-200"
                >
                    Add Card
                </button>
            </form>
        </div>
    );
};

export default PaymentMethod;