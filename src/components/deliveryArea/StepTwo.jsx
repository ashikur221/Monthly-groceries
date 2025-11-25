import React from 'react';
import { Check } from 'lucide-react';

export default function StepTwo({ register, setValue, watch, errors, nextStep, prevStep, currentStep, totalSteps }) {
  const selected = watch("householdSize");

  const options = [
    {
      id: "single",
      title: 'Single Person',
      subtitle: 'Perfect portions for one',
      emoji: '👨'
    },
    {
      id: "couple",
      title: 'Couple',
      subtitle: 'Perfect portions for two',
      emoji: '👨‍👩‍👧'
    },
    {
      id: "family",
      title: 'Family (3-5 People)',
      subtitle: 'Feed the whole family',
      emoji: '👨‍👩‍👧‍👦'
    }
  ];

  const handleSelect = (id) => {
    setValue("householdSize", id, { shouldValidate: true });
  };

  return (
    <div className="flex items-center justify-center">
      <div className="w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            How Many People are in Your<br />Household?
          </h1>
          <p className="text-gray-500 text-sm">
            We'll tailor your basket size accordingly
          </p>
        </div>

        {/* Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {options.map((option) => (
            <div
              key={option.id}
              onClick={() => handleSelect(option.id)}
              className={`relative p-6 rounded-2xl cursor-pointer transition-all duration-200 ${
                selected === option.id
                  ? 'bg-pink-50 border-2 border-purple-500 shadow-lg'
                  : 'bg-white border-2 border-gray-200 hover:border-purple-300'
              }`}
            >
              {selected === option.id && (
                <div className="absolute top-4 right-4 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                  <Check size={16} className="text-white" strokeWidth={3} />
                </div>
              )}

              <div className="flex flex-col items-center text-center">
                <div className="text-5xl mb-4">{option.emoji}</div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {option.title}
                </h3>
                <p className="text-sm text-gray-500">
                  {option.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

        {errors.householdSize && (
          <p className="text-red-500 text-sm text-center mb-4">Please select a household size</p>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-4">
          <button
            type="button"
            onClick={prevStep}
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-4 px-6 rounded-xl transition-all duration-200"
          >
            Back
          </button>
          <button
            type="button"
            onClick={nextStep}
            disabled={!selected}
            className={`flex-1 font-semibold py-4 px-6 rounded-xl transition-all duration-200 text-white text-lg ${
              selected
                ? ' bg-primaryColor cursor-pointer'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            Continue
          </button>
        </div>

        <input type="hidden" {...register("householdSize", { required: true })} />

        {/* Help Text */}
        <div className="mt-4 text-center">
          <p className="text-xs text-gray-400">
            ⓘ You can always change this later in your dashboard
          </p>
        </div>
      </div>
    </div>
  );
}