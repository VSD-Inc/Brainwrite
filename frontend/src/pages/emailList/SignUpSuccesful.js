/** @format */

import React from "react";

const SignUpSuccesful = () => {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <img
        src="https://brainwrite-assets.s3.amazonaws.com/bg-waves.svg"
        alt="Background waves"
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
      <div className="relative z-10 text-center text-white max-w-md mx-auto px-4">
        <img
          src="https://brainwrite-assets.s3.amazonaws.com/logo-orange.svg"
          alt="Brainwrite Logo"
          className="w-20 h-auto mx-auto mb-8 ready-to-transform-logo"
        />
        <h1 className="font-extrabold text-3xl mb-4">Sign Up Successful!</h1>
        <p className="font-normal text-lg">
          Thank you for signing up. You will receive updates and exclusive early
          access information soon.
        </p>
      </div>
    </div>
  );
};

export default SignUpSuccesful;
