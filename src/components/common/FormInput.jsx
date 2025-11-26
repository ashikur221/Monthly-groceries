import React from "react";
import { Title16 } from "@/components/common/Titlte";

const FormInput = ({
  label,
  icon: Icon,
  type = "text",
  register,
  name,
  errors,
  placeholder,
  validation = {}, // NEW
}) => {
  return (
    <div className="flex flex-col gap-3 w-full">
      <Title16 className={`text-black!`}>{label}</Title16>

      <div
        className={`lg:px-6 px-4 lg:py-5 py-4 rounded-lg bg-[#F5F5F6] flex items-center gap-3 w-full border 
        ${errors[name] ? "border-red-500" : "border-transparent"}`}
      >
        {Icon && (
          <span>
            <Icon />
          </span>
        )}

        <input
          {...register(name, validation)} // UPDATED
          type={type}
          placeholder={placeholder}
          className="border-none outline-none bg-transparent w-full text-base placeholder-[#5C5C5C]"
        />
      </div>

      {errors[name] && (
        <p className="text-red-500 text-sm">{errors[name].message}</p>
      )}
    </div>
  );
};

export default FormInput;
