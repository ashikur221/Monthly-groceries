import React from "react";
import { useForm } from "react-hook-form";
import AuthLayout from "./AuthLayout";
import NavLogo from "@/assets/images/LOGO2.png";
import { Title16, Title32 } from "@/components/common/Titlte";
import { EmailIcon, PasswordIcon } from "@/components/common/CustomIcons";
import { Link } from "react-router-dom";
import AuthBtn from "@/components/common/AuthBtn";
import FormInput from "@/components/common/FormInput";

const SignIn = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // Handle Form Submit
  const onSubmit = (data) => {
    console.log("Form Values:", data);
  };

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
            <Title32>Welcome back to CARTURA</Title32>
            <Title16 className={`text-[#5C5C5C]!`}>You’ve been missed!</Title16>
          </div>

          {/* FORM */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
          >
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
              validation={{ required: "Password is required" }}
            />

            <Link to="/auth/forgot-password" className="flex justify-end">
              <Title16 className={`text-primaryColor!`}>
                Forgot Password?
              </Title16>
            </Link>

            <div className="mt-4">
              <AuthBtn name="Sign In" />
            </div>

            <p className="text-center text-[#5A5C5F] text-base">
              New here? <Link to="/auth/sign-up">Create an account.</Link>
            </p>
          </form>
        </div>
      </div>
    </AuthLayout>
  );
};

export default SignIn;
