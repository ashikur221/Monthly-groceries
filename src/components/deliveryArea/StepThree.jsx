import React from 'react';
import { Check } from 'lucide-react';

export default function StepThree({ register, setValue, watch, errors, nextStep, prevStep }) {
  const selected = watch("deliveryFrequency");

  const options = [
    {
      id: "weekly",
      title: 'Weekly',
      subtitle: 'Fresh items every week - perfect for families',
      price: '$2,500',
      icon: '📦',
    },
    {
      id: "biweekly",
      title: 'Every 2 Weeks',
      subtitle: 'Good balance for smaller households',
      price: '$2,200',
      icon: '🛒',
    },
    {
      id: "monthly",
      title: 'Monthly',
      subtitle: 'Stock up once a month',
      price: '$4,000',
      icon: '🧺',
    },
  ];

  const handleSelect = (id) => {
    setValue("deliveryFrequency", id, { shouldValidate: true });
  };

  return (
    <div className="flex items-center justify-center p-4">
      <div className="">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            How Often do You Want Your Basket<br />Delivered?
          </h1>
          <p className="text-gray-500 text-sm">
            We'll tailor your basket size accordingly
          </p>
        </div>

        {/* Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {options.map((option) => (
            <button
              type="button"
              key={option.id}
              onClick={() => handleSelect(option.id)}
              className={`relative p-8 rounded-2xl transition-all duration-200 flex flex-col items-center text-center ${
                selected === option.id
                  ? 'bg-purple-100 border-2 border-purple-500 shadow-lg'
                  : 'bg-white border-2 border-gray-200 hover:border-purple-300'
              }`}
            >
              {selected === option.id && (
                <div className="absolute top-4 right-4 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}

              <div className="text-5xl mb-4">
                {option.icon}
              </div>

              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {option.title}
              </h3>

              <p className="text-sm text-gray-600 mb-4">
                {option.subtitle}
              </p>

              <p className="text-sm font-semibold text-gray-700">
                {option.price}
                <span className="text-gray-500 font-normal"> / delivery</span>
              </p>
            </button>
          ))}
        </div>

        {errors.deliveryFrequency && (
          <p className="text-red-500 text-sm text-center mb-4">Please select a delivery frequency</p>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-4 mb-4">
          <button
            type="button"
            onClick={prevStep}
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-4 px-6 rounded-lg transition-all duration-200"
          >
            Back
          </button>
          <button
            type="button"
            onClick={nextStep}
            disabled={!selected}
            className={`flex-1 py-4 px-6 rounded-lg font-semibold text-white transition-all duration-200 ${
              selected
                ? 'bg-purple-500 hover:bg-purple-600 cursor-pointer'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            Continue
          </button>
        </div>

        <input type="hidden" {...register("deliveryFrequency", { required: true })} />

        {/* Helper Text */}
        <p className="text-center text-xs text-gray-500">
          💬 You can always change this later in your dashboard
        </p>
      </div>
    </div>
  );
}