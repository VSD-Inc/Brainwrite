/** @format */

import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  sendVerification,
  verifyToken,
  verificationAndAuth,
  checkUserAuth,
  checkVerification,
} from "../../actions/auth";
import * as routes from "../../constants/routeNames.js";

const EmailHTML = () => {
  const verificationCode = "356821";
  const verificationLink = "https://www.google.com";
  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full px-5 overflow-x-hidden relative bg-[#F6F4F3]">
      <img
        className="mb-8"
        src="https://brainwrite-assets.s3.amazonaws.com/BW-Logo-plus-text.svg"
      ></img>
      <div className="flex flex-col w-full h-full bg-white items-start border-[0.6px] border-[#ABA5A1] max-w-[520px] pb-12 rounded-lg">
        <div className="px-5 w-full">
          <h1 className="text-2xl font-normal mt-10 text-left">
            Almost Ready!
          </h1>
        </div>
        <hr className="w-full h-[1px] bg-[#ABA5A1] border-0 mt-2" />
        <hr className="w-[168px] h-[1px] bg-[#E0752D] border-0 -mt-[1px] ml-5" />
        <div className="px-5 w-full">
          <label className="text-left block mt-4 text-base mb-5 max-w-[380px]">
            To verify your email, please go back to the browser window where you
            began setting up your Brainwrite.io account and input this code:{" "}
          </label>
          <div className="text-base text-center mt-8 w-full border-[1px] py-2 border-[#ABA5A1] rounded-lg">
            {verificationCode}
          </div>
          <div className="w-full text-left mt-6 text-xs">
            <span className="text-[#E0752D] font-semibold">Or</span> press the
            button below to activate your account faster{" "}
          </div>
          <div className="mt-4 w-full flex text-center align-left">
            <a
              href={verificationLink}
              className="cursor-pointer bg-[#E0752D] text-white rounded-lg text-xs py-4 px-4 "
            >
              Confirm your email
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailHTML;
