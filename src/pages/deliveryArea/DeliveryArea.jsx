import ProgressBar from "@/components/deliveryArea/ProgressBar";
import StepOne from "@/components/deliveryArea/StepOne";
import StepTwo from "@/components/deliveryArea/StepTwo";
import StepThree from "@/components/deliveryArea/StepThree";
import StepFour from "@/components/deliveryArea/StepFour";
import StepFive from "@/components/deliveryArea/StepFive";
import StepSix from "@/components/deliveryArea/StepSix";
import StepSeven from "@/components/deliveryArea/StepSeven";
import React, { useState } from "react";
import { useForm } from "react-hook-form";

const DeliveryArea = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 7;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors }
  } = useForm({
    defaultValues: {
      area: "",
      householdSize: "",
      deliveryFrequency: "",
      cookingPreference: "",
      mealPreferences: [],
      goals: [],
      servings: 2,
      recipesPerWeek: 3
    }
  });

  const formData = watch();

  const nextStep = async () => {
    const fields = {
      1: ["area"],
      2: ["householdSize"],
      3: ["deliveryFrequency"],
      4: ["cookingPreference"],
      5: ["mealPreferences"],
      6: ["goals"],
      7: ["servings", "recipesPerWeek"]
    };

    const currentFields = fields[currentStep];
    const isValid = await trigger(currentFields);
    
    if (isValid && currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const onSubmit = (data) => {
    console.log("Form Submitted:", data);
    // Handle form submission
  };

  const renderStep = () => {
    const commonProps = {
      register,
      errors,
      setValue,
      watch,
      nextStep,
      prevStep,
      currentStep,
      totalSteps
    };

    switch (currentStep) {
      case 1: return <StepOne {...commonProps} />;
      case 2: return <StepTwo {...commonProps} />;
      case 3: return <StepThree {...commonProps} />;
      case 4: return <StepFour {...commonProps} />;
      case 5: return <StepFive {...commonProps} />;
      case 6: return <StepSix {...commonProps} />;
      case 7: return <StepSeven {...commonProps} />;
      default: return <StepOne {...commonProps} />;
    }
  };

  return (
    <div className="flex flex-col gap-6 section-padding-x section-pading-y">
      <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />
      <div className=" max-w-7xl mx-auto">
        <form onSubmit={handleSubmit(onSubmit)}>
          {renderStep()}
        </form>
      </div>
    </div>
  );
};

export default DeliveryArea;