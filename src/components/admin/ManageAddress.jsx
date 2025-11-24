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
                        <button className='bg-red-600 text-white px-4 py-2 rounded'>Delete</button>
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