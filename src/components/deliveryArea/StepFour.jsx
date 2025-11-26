import React from 'react';
import { Check } from 'lucide-react';

export default function StepFour({ register, setValue, watch, errors, nextStep, prevStep }) {
  const selected = watch("cookingPreference");

  const options = [
    {
      id: "meat",
      title: 'Protein Packed - Meat',
      subtitle: 'High-protein meats to keep you strong and satisfied',
      icon: '🥩',
    },
    {
      id: "meat_veggies",
      title: 'Meat & Veggies',
      subtitle: 'Fresh veggies paired with hearty meats',
      icon: '🥗',
    },
    {
      id: "vegetarian",
      title: 'Vegetarian',
      subtitle: 'Plant-based delicious meals',
      icon: '🍜',
    },
    {
      id: "vegan",
      title: 'Vegan',
      subtitle: '100% plant-based options',
      icon: '🌱',
    },
    {
      id: "poultry",
      title: 'Poultry Focused',
      subtitle: 'Chicken and turkey based meals',
      icon: '🍗',
    },
    {
      id: "seafood",
      title: 'Seafood',
      subtitle: 'Fresh fish and seafood options',
      icon: '🐟',
    },
  ];

  const handleSelect = (id) => {
    setValue("cookingPreference", id, { shouldValidate: true });
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            "What's Your Favourite Thing to<br />Cook or Order?"
          </h1>
          <p className="text-gray-500 text-sm">
            We'll suggest meals that match your taste
          </p>
        </div>

        {/* Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {options.map((option) => (
            <button
              type="button"
              key={option.id}
              onClick={() => handleSelect(option.id)}
              className={`relative p-6 rounded-2xl transition-all duration-200 text-left ${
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

              <div className="flex items-start gap-4">
                <div className="text-4xl flex-shrink-0">
                  {option.icon}
                </div>

                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-gray-800 mb-1">
                    {option.title}
                  </h3>
                  <p className="text-xs text-gray-600">
                    {option.subtitle}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {errors.cookingPreference && (
          <p className="text-red-500 text-sm text-center mb-4">Please select a cooking preference</p>
        )}

        {/* Description Text */}
        <p className="text-center text-xs text-gray-500 mb-8">
          Cook fresh, eat well - explore our finest meals, fish, and farm produce.
        </p>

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
                ? ' bg-primaryColor  cursor-pointer'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            Continue
          </button>
        </div>

        <input type="hidden" {...register("cookingPreference", { required: true })} />

        {/* Helper Text */}
        <p className="text-center text-xs text-gray-500">
          💬 You can always change this later in your dashboard
        </p>
      </div>
    </div>
  );
}