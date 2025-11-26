import React from 'react';
import { useForm } from 'react-hook-form';
import { User, Mail, Phone, Edit } from 'lucide-react';

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import EditAddressForm from './EditAddressForm';


const ManageAddress = () => {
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
            <div className="border shadow-lg rounded-2xl p-5 space-y-4">
                <div className="bg-[#F5F5F6] p-4 rounded-lg flex items-center justify-between">
                    <div className="">
                        <p className="lg:text-2xl font-semibold">Bessie Cooper</p>
                        <p className="text-sm text-gray-500">2464 Royal Ln. Mesa, New Jersey 45463</p>
                    </div>
                    <div className="flex gap-4">

                        <Dialog>
                            <DialogTrigger asChild>
                                <button className='bg-green-600 text-white px-4 py-2 rounded'>Edit</button>
                            </DialogTrigger>
                            <DialogContent className="!max-w-[800px] max-h-[90vh] overflow-y-auto">
                                <DialogHeader>
                                    <DialogTitle className="lg:text-2xl my-4 font-semibold">Edit Delivery Address</DialogTitle>
                                    <p className='text-gray-500'>Update the address details below. Changes will be saved to your account.</p>
                                </DialogHeader>

                                {/* Form */}
                                <EditAddressForm />
                            </DialogContent>
                        </Dialog>

                        <Dialog>
                            <DialogTrigger asChild>
                                <button className='bg-red-600 text-white px-4 py-2 rounded'>Delete</button>
                            </DialogTrigger>
                            <DialogContent className=" overflow-y-auto">

                                <div className="my-10">
                                    <div className="bg-red-300 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="36" height="33" viewBox="0 0 36 33" fill="none">
                                            <path d="M17.9985 23.1289C16.9921 23.1289 16.1484 23.9725 16.1484 24.979C16.1484 25.9854 16.9921 26.8291 17.9985 26.8291C18.968 26.8291 19.8486 25.9854 19.8042 25.0234C19.8486 23.9651 19.0124 23.1289 17.9985 23.1289Z" fill="#FF383C" />
                                            <path d="M35.124 29.6828C36.2858 27.6773 36.2932 25.287 35.1388 23.2889L23.5498 3.21916C22.4028 1.19886 20.3307 0 18.007 0C15.6832 0 13.6111 1.20626 12.4641 3.21176L0.860327 23.3037C-0.294129 25.324 -0.286728 27.7291 0.882528 29.7346C2.03698 31.7179 4.10168 32.9094 6.41059 32.9094H29.5589C31.8752 32.9094 33.9547 31.7031 35.124 29.6828ZM32.6079 28.2324C31.964 29.3424 30.8244 30.0011 29.5515 30.0011H6.40319C5.14513 30.0011 4.01288 29.3572 3.38385 28.2694C2.74742 27.1667 2.74002 25.8495 3.37645 24.7394L14.9802 4.65482C15.6092 3.55217 16.7341 2.90094 18.007 2.90094C19.2724 2.90094 20.4047 3.55957 21.0337 4.66223L32.6301 24.7468C33.2517 25.8272 33.2443 27.1297 32.6079 28.2324Z" fill="#FF383C" />
                                            <path d="M17.5376 10.1382C16.657 10.3898 16.1094 11.189 16.1094 12.1585C16.1538 12.7431 16.1908 13.3351 16.2352 13.9198C16.361 16.1473 16.4868 18.3304 16.6126 20.5579C16.657 21.3127 17.2416 21.8603 17.9965 21.8603C18.7513 21.8603 19.3433 21.2757 19.3803 20.5135C19.3803 20.0546 19.3803 19.6328 19.4247 19.1666C19.5061 17.7383 19.5949 16.3101 19.6763 14.8818C19.7207 13.9568 19.8022 13.0317 19.8466 12.1067C19.8466 11.7736 19.8022 11.4776 19.6763 11.1816C19.2989 10.3528 18.4183 9.93096 17.5376 10.1382Z" fill="#FF383C" />
                                        </svg>
                                    </div>
                                    <p className="lg:text-2xl text-center font-semibold">Delete Delivery Address</p>
                                    <p className="text-sm text-gray-500 text-center">
                                        Are you sure you want to delete this address? This action cannot be undone and the address will be permanently removed from your account.
                                    </p>
                                </div>

                                <div className="flex gap-5">
                                    <button
                                        className="w-full  hover:bg-red-700 hover:text-white text-red-500 border border-red-500 font-medium py-4 rounded-xl transition-colors duration-200 shadow-lg shadow-purple-200"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        className="w-full bg-[#A342BE] hover:bg-purple-700 text-white font-medium py-4 rounded-xl transition-colors duration-200 shadow-lg shadow-purple-200"
                                    >
                                        Save Changes
                                    </button>
                                </div>
                            </DialogContent>
                        </Dialog>
                    </div>
                </div>
            </div>

            <p className="lg:text-2xl my-4 font-semibold">Add Your Address</p>
            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 border p-8 rounded-2xl">
                {/* First Name and Last Name Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* First Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            First Name <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-600" />
                            <input
                                {...register('firstName', {
                                    required: 'First name is required',
                                    minLength: { value: 2, message: 'Minimum 2 characters required' }
                                })}
                                type="text"
                                placeholder="Enter Your Name"
                                className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-xl border-0 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                            />
                        </div>
                        {errors.firstName && (
                            <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>
                        )}
                    </div>

                    {/* Last Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Last Name <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-600" />
                            <input
                                {...register('lastName', {
                                    required: 'Last name is required',
                                    minLength: { value: 2, message: 'Minimum 2 characters required' }
                                })}
                                type="text"
                                placeholder="Enter Your Name"
                                className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-xl border-0 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                            />
                        </div>
                        {errors.lastName && (
                            <p className="text-red-500 text-xs mt-1">{errors.lastName.message}</p>
                        )}
                    </div>
                </div>

                {/* Company Name */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Company Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                        <input
                            {...register('company', {
                                required: 'Company is required',
                            })}
                            type="text"
                            placeholder="Enter Company Name"
                            className="w-full pl-3  py-4 bg-gray-50 rounded-xl border-0 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                        />
                    </div>
                    {errors.company && (
                        <p className="text-red-500 text-xs mt-1">{errors.company.message}</p>
                    )}
                </div>


                {/* Country Name */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Country Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                        <input
                            {...register('country', {
                                required: 'Country is required',
                            })}
                            type="text"
                            placeholder="Enter Country Name"
                            className="w-full pl-3  py-4 bg-gray-50 rounded-xl border-0 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                        />
                    </div>
                    {errors.country && (
                        <p className="text-red-500 text-xs mt-1">{errors.country.message}</p>
                    )}
                </div>

                {/* Street Address */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Street Address <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                        <input
                            {...register('street', {
                                required: 'Enter Street Address',
                            })}
                            type="text"
                            placeholder="Enter Street Name"
                            className="w-full pl-3  py-4 bg-gray-50 rounded-xl border-0 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                        />
                    </div>
                    {errors.street && (
                        <p className="text-red-500 text-xs mt-1">{errors.street.message}</p>
                    )}
                </div>

                {/* City */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        City <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                        <input
                            {...register('city', {
                                required: 'Enter City Address',
                            })}
                            type="text"
                            placeholder="Enter City Name"
                            className="w-full pl-3  py-4 bg-gray-50 rounded-xl border-0 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                        />
                    </div>
                    {errors.city && (
                        <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>
                    )}
                </div>

                {/* State */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        State <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                        <input
                            {...register('state', {
                                required: 'Enter State Address',
                            })}
                            type="text"
                            placeholder="Enter State Name"
                            className="w-full pl-3  py-4 bg-gray-50 rounded-xl border-0 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                        />
                    </div>
                    {errors.state && (
                        <p className="text-red-500 text-xs mt-1">{errors.state.message}</p>
                    )}
                </div>


                {/* State */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Zip Code <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                        <input
                            {...register('zip', {
                                required: 'Enter Zip Code Address',
                            })}
                            type="text"
                            placeholder="Enter Zip Code Name"
                            className="w-full pl-3  py-4 bg-gray-50 rounded-xl border-0 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                        />
                    </div>
                    {errors.zip && (
                        <p className="text-red-500 text-xs mt-1">{errors.zip.message}</p>
                    )}
                </div>


                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full bg-[#A342BE] hover:bg-purple-700 text-white font-medium py-4 rounded-xl transition-colors duration-200 shadow-lg shadow-purple-200"
                >
                    Add Address
                </button>
            </form>
        </div>
    );
};

export default ManageAddress;