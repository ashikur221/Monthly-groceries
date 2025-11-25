import React from 'react';

export default function StepOne({ register, errors, nextStep, currentStep, totalSteps }) {
  return (
    <div className="flex items-center justify-center p-4">
      <div className="w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Let's Check if We Deliver to Your Area
          </h1>
          <p className="text-gray-500 text-sm">
            Please enter your area name or postal code to continue
          </p>
        </div>

        {/* Input Field */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Enter area or postal code"
            {...register("area", { required: "Area or postal code is required" })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 text-gray-700 placeholder-gray-400"
          />
          {errors.area && (
            <p className="text-red-500 text-sm mt-2">{errors.area.message}</p>
          )}
        </div>

        {/* Illustration */}
        <div className="mb-12 h-40 flex items-center justify-center relative">
          <svg viewBox="0 0 400 160" className="w-full h-full">
            {/* Sun */}
            <circle cx="200" cy="40" r="20" fill="#1a1a1a" opacity="0.9" />

            {/* Mountains */}
            <path d="M 0 100 L 60 50 L 120 100" fill="#b8a0d9" opacity="0.8" />
            <path d="M 40 100 L 90 60 L 140 100" fill="#d4b5e8" />

            {/* Truck */}
            <g>
              <rect x="150" y="85" width="60" height="25" fill="#b8a0d9" rx="3" />
              <rect x="210" y="80" width="30" height="30" fill="#9b7fbf" rx="2" />
              <circle cx="165" cy="115" r="6" fill="#333" />
              <circle cx="225" cy="115" r="6" fill="#333" />
              <rect x="215" y="85" width="18" height="12" fill="#e8dff5" opacity="0.6" />
            </g>

            {/* House */}
            <g>
              <rect x="310" y="90" width="50" height="35" fill="#d4a574" rx="2" />
              <path d="M 310 90 L 335 65 L 360 90" fill="#c9956b" />
              <rect x="328" y="105" width="14" height="20" fill="#8b6f47" rx="1" />
              <circle cx="340" cy="115" r="1.5" fill="#d4a574" />
              <rect x="318" y="98" width="8" height="8" fill="#e8dff5" opacity="0.7" />
              <rect x="340" y="98" width="8" height="8" fill="#e8dff5" opacity="0.7" />
            </g>
          </svg>
        </div>

        {/* Continue Button */}
        <button
          type="button"
          onClick={nextStep}
          className="w-full bg-primaryColor text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200"
        >
          Continue
        </button>
      </div>
    </div>
  );
}