import React, { useState } from "react";
import { useForm } from "react-hook-form";
import AuthLayout from "./AuthLayout";
import NavLogo from "@/assets/images/LOGO2.png";
import { Title16, Title32 } from "@/components/common/Titlte";
import { Link } from "react-router-dom";
import AuthBtn from "@/components/common/AuthBtn";
import OTPInput from "react-otp-input";

const OtpForm = () => {
  const [otp, setOtp] = useState("");

  const {
    handleSubmit,
    formState: { errors },
  } = useForm();

  // Submit handler
  const onSubmit = () => {
    console.log("OTP:", otp);
  };

  return (
    <AuthLayout>
      <div className="rounded-[30px] border lg:p-12 p-6 border-primaryColor bg-white flex flex-col lg:gap-8 gap-4">
        {/* Logo */}
        <Link to={`/`}>
               
               <img
                 src={NavLogo}
                 alt="Logo"
                 className="rounded-[16px] object-cover w-[100px]"
               />
               </Link>

        <div className="flex flex-col gap-9">
          {/* Heading */}
          <div className="flex flex-col gap-3 text-center">
            <Title32>Verify Your Email</Title32>
            <Title16 className={`text-[#5C5C5C]!`}>
              We’ve sent a verification code to your email{" "}
              <span className="text-primaryColor">yourmail@gmail.com</span>
            </Title16>
          </div>

          {/* OTP FORM */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col lg:gap-8 gap-4 items-center"
          >
            {/* OTP INPUT */}
         <OTPInput
            value={otp}
            onChange={setOtp}
            numInputs={6}
            inputStyle={{
              width: "80px",
              height: "80px",
              boxSizing: "border-box",
            }}
            renderInput={(props) => (
              <input
                {...props}
                className="border  bg-transparent rounded-lg text-[28px] border-primaryColor text-black! text-center outline-none ml-4 shadow-sm "
              />
            )}
          />

            {errors.otp && (
              <p className="text-red-500 text-sm">{errors.otp.message}</p>
            )}

            {/* Submit Button */}
            <div className="w-full mt-2">
              <AuthBtn name="Verify" />
            </div>

            {/* Resend link */}
            <p className="text-center text-[#5A5C5F] text-base">
              Didn’t receive the code?{" "}
              <Link to="#" className="text-primaryColor">
                Resend Code
              </Link>
            </p>
          </form>
        </div>
      </div>
    </AuthLayout>
  );
};

export default OtpForm;
