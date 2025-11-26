import React from 'react';

export default function StepFive({ register, setValue, watch, errors, nextStep, prevStep }) {
  const selected = watch("mealPreferences") || [];

  const preferences = [
    { id: 'low_carb', label: 'Low Carb', position: 'left' },
    { id: 'high_protein', label: 'High Protein', position: 'right' },
    { id: 'low_calorie', label: 'Low calorie', position: 'left' },
    { id: 'low_sugar', label: 'Low sugar', position: 'right' },
    { id: 'plant_based', label: 'Plant based', position: 'left' },
    { id: 'low_salt', label: 'Low salt', position: 'right' },
  ];

  const togglePreference = (id) => {
    const newSelected = selected.includes(id)
      ? selected.filter(item => item !== id)
      : [...selected, id];
    
    setValue("mealPreferences", newSelected, { shouldValidate: true });
  };

  return (
    <div className="4">
      <div className="">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            What Kind of Meals do You Usually<br />Enjoy?
          </h1>
          <p className="text-gray-500 text-sm">
            Pick all options every time it's what you like your meals easily
          </p>
        </div>

        {/* Preferences Grid */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {preferences.map((pref) => (
            <div key={pref.id} className={pref.position === 'right' ? 'col-start-2' : 'col-start-1'}>
              <button
                type="button"
                onClick={() => togglePreference(pref.id)}
                className={`w-full px-6 py-3 rounded-full font-semibold transition-all duration-200 flex items-center justify-between ${
                  selected.includes(pref.id)
                    ? 'bg-purple-500 text-white shadow-lg'
                    : 'bg-white border-2 border-gray-300 text-gray-700 hover:border-purple-300'
                }`}
              >
                <span>{pref.label}</span>
                {selected.includes(pref.id) && (
                  <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  </div>
                )}
              </button>
            </div>
          ))}
        </div>

        {errors.mealPreferences && (
          <p className="text-red-500 text-sm text-center mb-4">Please select at least one preference</p>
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
            disabled={selected.length === 0}
            className={`flex-1 py-4 px-6 rounded-lg font-semibold text-white transition-all duration-200 ${
              selected.length > 0
                ? ' bg-primaryColor cursor-pointer'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            Continue
          </button>
        </div>

        <input type="hidden" {...register("mealPreferences", { validate: value => value.length > 0 })} />

        {/* Helper Text */}
        <p className="text-center text-xs text-gray-500">
          💬 You can always change this later in your dashboard
        </p>
      </div>
    </div>
  );
}