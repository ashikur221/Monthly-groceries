import React from 'react';

const ProgressBar = ({ currentStep, totalSteps }) => {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="w-full bg-gray-200 h-2">
      <div 
        className="bg-purple-600 h-2 transition-all duration-300"
        style={{ width: `${progress}%` }}
      ></div>
      <div className="flex justify-between mt-2 px-4">
        <span className="text-sm text-gray-600">Step {currentStep} of {totalSteps}</span>
        <span className="text-sm text-gray-600">{Math.round(progress)}% Complete</span>
      </div>
    </div>
  );
};

export default ProgressBar;