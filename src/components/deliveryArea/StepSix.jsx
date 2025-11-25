import React from 'react';
import { Check } from 'lucide-react';

export default function StepSix({ register, setValue, watch, errors, nextStep, prevStep }) {
  const selected = watch("goals") || [];

  const goals = [
    { id: 'discover_recipes', label: 'Discover New Recipes' },
    { id: 'save_time', label: 'Save Time' },
    { id: 'save_money', label: 'Save Money' },
    { id: 'eat_healthy', label: 'Eat Healthy' },
    { id: 'waste_less', label: 'Waste Less Food' },
    { id: 'easier_planning', label: 'Easier Meal Planning' },
  ];

  const toggleGoal = (id) => {
    const newSelected = selected.includes(id)
      ? selected.filter(item => item !== id)
      : [...selected, id];
    
    setValue("goals", newSelected, { shouldValidate: true });
  };

  return (
    <div className="">
      <div className="">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            What are Your Goals With<br />CARTURA?
          </h1>
          <p className="text-gray-500 text-sm">
            Let us know what's important to you
          </p>
        </div>

        {/* Goals List */}
        <div className="space-y-4 mb-8">
          {goals.map((goal) => (
            <button
              type="button"
              key={goal.id}
              onClick={() => toggleGoal(goal.id)}
              className={`w-full px-6 py-4 rounded-xl font-medium transition-all duration-200 flex items-center justify-between text-left ${
                selected.includes(goal.id)
                  ? 'bg-purple-100 border-2 border-purple-500 text-gray-800'
                  : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-purple-300'
              }`}
            >
              <span>{goal.label}</span>
              {selected.includes(goal.id) && (
                <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}
            </button>
          ))}
        </div>

        {errors.goals && (
          <p className="text-red-500 text-sm text-center mb-4">Please select at least one goal</p>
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

        <input type="hidden" {...register("goals", { validate: value => value.length > 0 })} />

        {/* Helper Text */}
        <p className="text-center text-xs text-gray-500">
          💬 You can always change this later in your dashboard
        </p>
      </div>
    </div>
  );
}