import React from "react";
import { useForm } from "react-hook-form";
import AuthLayout from "./AuthLayout";
import NavLogo from "@/assets/images/LOGO2.png";
import { Title16, Title32 } from "@/components/common/Titlte";
import {
  AvatarIcon,
  EmailIcon,
  PasswordIcon,
} from "@/components/common/CustomIcons";
import { Link } from "react-router-dom";
import AuthBtn from "@/components/common/AuthBtn";
import FormInput from "@/components/common/FormInput";

const SignUp = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  // Handle Form Submit
  const onSubmit = (data) => {
    console.log("Form Values:", data);
  };

  const passwordValue = watch("password");

  return (
    <AuthLayout>
      <div className="rounded-[30px] border lg:p-12 p-6 border-primaryColor bg-white flex flex-col lg:gap-8 gap-4">
        <Link to={`/`}>
          <img
            src={NavLogo}
            alt="Logo"
            className="rounded-[16px] object-cover w-[100px]"
          />
        </Link>

        <div className="flex flex-col lg:gap-9 gap-3.5">
          <div className="flex flex-col gap-3">
            <Title32>Create your CARTURA account</Title32>
            <Title16 className={`text-[#5C5C5C]!`}>
              Let’s get you started!
            </Title16>
          </div>

          {/* FORM */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
          >
            {/* Name */}
            <FormInput
              label="Name"
              name="name"
              icon={AvatarIcon}
              placeholder="Enter your name"
              register={register}
              errors={errors}
              type="text"
              validation={{ required: "Name is required" }}
            />

            {/* Email */}
            <FormInput
              label="Email Address"
              name="email"
              icon={EmailIcon}
              placeholder="Enter your email"
              register={register}
              errors={errors}
              type="email"
              validation={{ required: "Email is required" }}
            />

            {/* Password */}
            <FormInput
              label="Password"
              name="password"
              icon={PasswordIcon}
              placeholder="Enter your password"
              register={register}
              errors={errors}
              type="password"
              validation={{
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              }}
            />

            {/* Confirm Password */}
            <FormInput
              label="Confirm Password"
              name="confirmPassword"
              icon={PasswordIcon}
              placeholder="Enter your confirm password"
              register={register}
              errors={errors}
              type="password"
              validation={{
                required: "Confirm Password is required",
                validate: (value) =>
                  value === passwordValue || "Passwords do not match",
              }}
            />

            <div className="mt-4">
              <AuthBtn name="Sign Up" />
            </div>

            <p className="text-center text-[#5A5C5F] text-base">
              Already have an account? <Link to="/auth/sign-in">Sign In.</Link>
            </p>
          </form>
        </div>
      </div>
    </AuthLayout>
  );
};

export default SignUp;
