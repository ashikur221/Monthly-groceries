import React from 'react';

export default function StepSeven({ register, setValue, watch, nextStep, prevStep }) {
  const servings = watch("servings") || 2;
  const recipesPerWeek = watch("recipesPerWeek") || 3;

  const basePrice = 60;
  const servingPrice = 15;
  const recipePrice = 12;

  const servingCost = servings * servingPrice;
  const recipeCost = recipesPerWeek * recipePrice;
  const totalCost = basePrice + servingCost + recipeCost;

  const incrementServings = () => setValue("servings", servings + 1);
  const decrementServings = () => setValue("servings", servings > 1 ? servings - 1 : 1);

  const incrementRecipes = () => setValue("recipesPerWeek", recipesPerWeek + 1);
  const decrementRecipes = () => setValue("recipesPerWeek", recipesPerWeek > 1 ? recipesPerWeek - 1 : 1);

  const setServings = (num) => setValue("servings", num);
  const setRecipesPerWeek = (num) => setValue("recipesPerWeek", num);

  return (
    <div className="">
      <div className="">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Your Plan
          </h1>
          <p className="text-gray-500 text-sm">
            After leaving your preferences, filled out the suggested approaches
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Left Section - Plan Settings */}
          <div className="lg:col-span-2">
            {/* Servings per recipe */}
            <div className="mb-8">
              <label className="block text-gray-700 font-medium mb-4">
                Servings per recipe
              </label>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={decrementServings}
                  className="w-10 h-10 rounded-lg bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-gray-700 font-semibold transition"
                >
                  −
                </button>
                <input
                  type="text"
                  value={servings}
                  readOnly
                  className="w-12 text-center text-gray-800 font-semibold text-lg border-2 border-gray-300 rounded-lg py-2"
                />
                <button
                  type="button"
                  onClick={incrementServings}
                  className="w-10 h-10 rounded-lg bg-purple-500 hover:bg-purple-600 flex items-center justify-center text-white font-semibold transition"
                >
                  +
                </button>
                <div className="flex gap-2 ml-4">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      type="button"
                      key={num}
                      onClick={() => setServings(num)}
                      className={`w-10 h-10 rounded-lg font-semibold transition ${
                        servings === num
                          ? 'bg-purple-500 text-white'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Recipes per week */}
            <div>
              <label className="block text-gray-700 font-medium mb-4">
                Your recipes per week:
              </label>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={decrementRecipes}
                  className="w-10 h-10 rounded-lg bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-gray-700 font-semibold transition"
                >
                  −
                </button>
                <input
                  type="text"
                  value={recipesPerWeek}
                  readOnly
                  className="w-12 text-center text-gray-800 font-semibold text-lg border-2 border-gray-300 rounded-lg py-2"
                />
                <button
                  type="button"
                  onClick={incrementRecipes}
                  className="w-10 h-10 rounded-lg bg-purple-500 hover:bg-purple-600 flex items-center justify-center text-white font-semibold transition"
                >
                  +
                </button>
                <div className="flex gap-2 ml-4">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      type="button"
                      key={num}
                      onClick={() => setRecipesPerWeek(num)}
                      className={`w-10 h-10 rounded-lg font-semibold transition ${
                        recipesPerWeek === num
                          ? 'bg-purple-500 text-white'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Section - Summary */}
          <div className="lg:col-span-1">
            <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4">
                Your Summary
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-700">Servings preferences</span>
                  <span className="font-semibold text-gray-800">${servingCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-700">Recipe summary</span>
                  <span className="font-semibold text-gray-800">${recipeCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-700">2 recipe/3 Servings</span>
                  <span className="font-semibold text-gray-800">$36.13 $32.00</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-700">Exclusive shipping</span>
                  <span className="font-semibold text-gray-800">$30.00</span>
                </div>
              </div>

              <div className="border-t-2 border-purple-200 pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-800 font-bold">Total Per Week</span>
                  <span className="text-2xl font-bold text-purple-600">
                    ${(totalCost + 30).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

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
            type="submit"
            className="flex-1 py-4 px-6 rounded-lg font-semibold text-white  bg-primaryColor transition-all duration-200"
          >
            Complete Registration
          </button>
        </div>

        <input type="hidden" {...register("servings")} />
        <input type="hidden" {...register("recipesPerWeek")} />

        {/* Helper Text */}
        <p className="text-center text-xs text-gray-500">
          💬 You can always change this later in your dashboard
        </p>
      </div>
    </div>
  );
}