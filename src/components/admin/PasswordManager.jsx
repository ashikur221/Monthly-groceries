import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { User, Mail, Phone, Edit, Calendar, Eye, EyeClosed } from 'lucide-react';
import { Checkbox } from 'antd';
import { FcGoogle } from "react-icons/fc";


const PasswordManager = () => {
    const [showPassword, setShowPassword] = useState(false);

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



            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 border p-8 rounded-2xl">

                {/* Card Holder */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Password
                    </label>
                    <div className="relative">

                        <input
                            {...register('newPassword', {
                                required: 'new password is required',
                            })}
                            type={showPassword ? 'text' : 'password'}
                            placeholder="***********"
                            className="w-full pl-3  py-4 bg-gray-50 rounded-xl border-0 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                        />
                        {
                            showPassword ?
                                <Eye onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-600" />
                                :
                                <EyeClosed onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-600" />
                        }
                    </div>
                    {errors.password && (
                        <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
                    )}
                </div>


                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        New Password
                    </label>
                    <div className="relative">

                        <input
                            {...register('newPassword', {
                                required: 'new password is required',
                            })}
                            type={showPassword ? 'text' : 'password'}
                            placeholder="***********"
                            className="w-full pl-3  py-4 bg-gray-50 rounded-xl border-0 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                        />
                        {
                            showPassword ?
                                <Eye onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-600" />
                                :
                                <EyeClosed onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-600" />
                        }
                    </div>
                    {errors.newPassword && (
                        <p className="text-red-500 text-xs mt-1">{errors.newPassword.message}</p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Confirm New Password
                    </label>
                    <div className="relative">

                        <input
                            {...register('newPassword', {
                                required: 'new password is required',
                            })}
                            type={showPassword ? 'text' : 'password'}
                            placeholder="***********"
                            className="w-full pl-3  py-4 bg-gray-50 rounded-xl border-0 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                        />
                        {
                            showPassword ?
                                <Eye onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-600" />
                                :
                                <EyeClosed onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-600" />
                        }
                    </div>
                    {errors.confirmPassword && (
                        <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>
                    )}
                </div>






                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full bg-[#A342BE] hover:bg-purple-700 text-white font-medium py-4 rounded-xl transition-colors duration-200 shadow-lg shadow-purple-200"
                >
                    Update Password
                </button>
            </form>
        </div>
    );
};

export default PasswordManager;