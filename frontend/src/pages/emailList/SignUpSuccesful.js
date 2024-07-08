/** @format */

// SignUpSuccesful.js
import React from "react";

const SignUpSuccesful = () => {
  return (
    <div className="bg-white flex flex-col align-start items-center w-full h-full text-bwdblue text-center">
      <img
        src="https://brainwrite-assets.s3.amazonaws.com/Brainwrite+Logo+PF+1.svg"
        alt="Brainwrite Logo"
        className="w-[80px] sm:w-[80px] mt-[20vw] mb-[6vw] sm:mt-[15vw] sm:mb-[4vw] md:mt-[15vw] md:mb-[3vw] lg:w-[90px] lg:mt-[10vw] lg:mb-[3vw]  xl:mt-[10vw] xl:mb-[3vw] h-auto ready-to-transform-logo"
      ></img>
      <h1 className="font-extrabold text-[2.2rem] mt-[0vw] mb-[2vw]">
        Sign Up Successful!
      </h1>
      <p className="font-normal text-[1.1rem] mx-[20vw] lg:mx-[34vw] mb-[2.5vw]">
        Thank you for signing up. You will receive updates and exclusive early
        access information soon.
      </p>
    </div>
  );
};

export default SignUpSuccesful;
